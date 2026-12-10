from datetime import datetime
from pydantic import BaseModel, Field


class QuoteInquiryCreate(BaseModel):
    contact_name: str = Field(..., min_length=2, max_length=120)
    business_name: str | None = Field(default=None, max_length=160)
    phone_or_email: str = Field(..., min_length=5, max_length=160)
    sector: str = Field(..., min_length=2, max_length=120)
    project_type_id: str = Field(..., min_length=2, max_length=60)
    project_label: str = Field(..., min_length=2, max_length=160)
    estimated_min_kes: int = Field(..., ge=0)
    estimated_max_kes: int = Field(..., ge=0)
    care_plan_id: str = Field(default="none", max_length=60)
    notes: str | None = Field(default=None, max_length=2000)


class QuoteInquiryResponse(QuoteInquiryCreate):
    id: int
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}