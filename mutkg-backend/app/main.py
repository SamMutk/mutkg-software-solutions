import os
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from app.database import (
    create_inquiry as db_create_inquiry,
    init_db,
    is_postgres,
    list_inquiries as db_list_inquiries,
)
from app.schemas import QuoteInquiryCreate, QuoteInquiryResponse

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="Mutk-G Software Solutions API",
    version="1.0.0",
    description="Lead capture, scope estimation, and product inquiry API for Mutk-G Software Solutions Ltd.",
    lifespan=lifespan,
)

raw_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:3000,https://mutkgsoftware.co.ke,https://www.mutkgsoftware.co.ke",
)
cors_origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.get("/api/v1/health")
def health_check():
    return {
        "status": "ok",
        "service": "mutkg-api",
        "database": "postgresql" if is_postgres() else "sqlite",
    }


@app.post(
    "/api/v1/inquiries",
    response_model=QuoteInquiryResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_inquiry(payload: QuoteInquiryCreate):
    if payload.estimated_max_kes < payload.estimated_min_kes:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Maximum estimate cannot be lower than minimum estimate.",
        )

    return db_create_inquiry(payload.model_dump())


@app.get("/api/v1/inquiries", response_model=list[QuoteInquiryResponse])
def list_inquiries(limit: int = 50):
    safe_limit = max(1, min(limit, 100))
    return db_list_inquiries(limit=safe_limit)