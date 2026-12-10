import os
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "").strip()
DB_PATH = Path(__file__).resolve().parent.parent / "mutkg_local.db"


def is_postgres() -> bool:
    return DATABASE_URL.startswith(("postgres://", "postgresql://"))


def _get_sqlite_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def _get_pg_conn():
    import psycopg

    return psycopg.connect(DATABASE_URL)


def init_db() -> None:
    if is_postgres():
        with _get_pg_conn() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    CREATE TABLE IF NOT EXISTS quote_inquiries (
                        id SERIAL PRIMARY KEY,
                        contact_name TEXT NOT NULL,
                        business_name TEXT,
                        phone_or_email TEXT NOT NULL,
                        sector TEXT NOT NULL,
                        project_type_id TEXT NOT NULL,
                        project_label TEXT NOT NULL,
                        estimated_min_kes INTEGER NOT NULL,
                        estimated_max_kes INTEGER NOT NULL,
                        care_plan_id TEXT NOT NULL,
                        notes TEXT,
                        status TEXT NOT NULL DEFAULT 'new',
                        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                    );
                    """
                )
            conn.commit()
    else:
        with _get_sqlite_conn() as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS quote_inquiries (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    contact_name TEXT NOT NULL,
                    business_name TEXT,
                    phone_or_email TEXT NOT NULL,
                    sector TEXT NOT NULL,
                    project_type_id TEXT NOT NULL,
                    project_label TEXT NOT NULL,
                    estimated_min_kes INTEGER NOT NULL,
                    estimated_max_kes INTEGER NOT NULL,
                    care_plan_id TEXT NOT NULL,
                    notes TEXT,
                    status TEXT NOT NULL DEFAULT 'new',
                    created_at TEXT NOT NULL
                );
                """
            )
            conn.commit()


def create_inquiry(payload: dict[str, Any]) -> dict[str, Any]:
    created_at = datetime.now(timezone.utc).isoformat()

    if is_postgres():
        from psycopg.rows import dict_row

        with _get_pg_conn() as conn:
            with conn.cursor(row_factory=dict_row) as cur:
                cur.execute(
                    """
                    INSERT INTO quote_inquiries (
                        contact_name, business_name, phone_or_email, sector,
                        project_type_id, project_label, estimated_min_kes,
                        estimated_max_kes, care_plan_id, notes, status, created_at
                    )
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, 'new', %s)
                    RETURNING *;
                    """,
                    (
                        payload["contact_name"],
                        payload.get("business_name") or "",
                        payload["phone_or_email"],
                        payload["sector"],
                        payload["project_type_id"],
                        payload["project_label"],
                        payload["estimated_min_kes"],
                        payload["estimated_max_kes"],
                        payload["care_plan_id"],
                        payload.get("notes") or "",
                        created_at,
                    ),
                )
                row = cur.fetchone()
            conn.commit()
            if row is None:
                raise RuntimeError("Failed to insert inquiry into PostgreSQL.")
            result: dict[str, Any] = dict(row)
            if isinstance(result.get("created_at"), datetime):
                result["created_at"] = result["created_at"].isoformat()
            return result

    with _get_sqlite_conn() as conn:
        cur = conn.execute(
            """
            INSERT INTO quote_inquiries (
                contact_name, business_name, phone_or_email, sector,
                project_type_id, project_label, estimated_min_kes,
                estimated_max_kes, care_plan_id, notes, status, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)
            """,
            (
                payload["contact_name"],
                payload.get("business_name") or "",
                payload["phone_or_email"],
                payload["sector"],
                payload["project_type_id"],
                payload["project_label"],
                payload["estimated_min_kes"],
                payload["estimated_max_kes"],
                payload["care_plan_id"],
                payload.get("notes") or "",
                created_at,
            ),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM quote_inquiries WHERE id = ?", (cur.lastrowid,)
        ).fetchone()
        if row is None:
            raise RuntimeError("Failed to retrieve inserted inquiry from SQLite.")
        return dict(row)


def list_inquiries(limit: int = 50) -> list[dict[str, Any]]:
    if is_postgres():
        from psycopg.rows import dict_row

        with _get_pg_conn() as conn:
            with conn.cursor(row_factory=dict_row) as cur:
                cur.execute(
                    "SELECT * FROM quote_inquiries ORDER BY id DESC LIMIT %s;",
                    (limit,),
                )
                rows = cur.fetchall()
            results: list[dict[str, Any]] = []
            for r in rows:
                item: dict[str, Any] = dict(r)
                if isinstance(item.get("created_at"), datetime):
                    item["created_at"] = item["created_at"].isoformat()
                results.append(item)
            return results

    with _get_sqlite_conn() as conn:
        rows = conn.execute(
            "SELECT * FROM quote_inquiries ORDER BY id DESC LIMIT ?", (limit,)
        ).fetchall()
        return [dict(r) for r in rows]