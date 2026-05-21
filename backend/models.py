"""
NeuroBiz AI — Pydantic Models
"""
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime


# ---- Auth Models ----

class UserCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5)
    password: str = Field(..., min_length=8)


class UserLogin(BaseModel):
    email: str
    password: str


class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    role: str = "user"


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


# ---- Lead Models ----

class LeadCreate(BaseModel):
    name: str
    contact: str
    email: str
    value: float = 0
    source: str = "Website"
    status: str = "Cold"
    notes: Optional[str] = None


class LeadResponse(BaseModel):
    id: str
    name: str
    contact: str
    email: str
    score: int = 50
    status: str
    value: float
    source: str
    last_activity: Optional[str] = None
    created_at: Optional[str] = None


# ---- AI Models ----

class ChatMessage(BaseModel):
    message: str
    conversation_history: Optional[List[dict]] = []


class ChatResponse(BaseModel):
    response: str
    model: str = "neurobiz-chat-v2"
    timestamp: str


class InsightRequest(BaseModel):
    context: Optional[str] = "general"
    type: Optional[str] = None


class WebsiteRequest(BaseModel):
    prompt: str


# ---- Dashboard Models ----

class DashboardMetric(BaseModel):
    title: str
    value: float
    change: float
    format: str


class InvoiceCreate(BaseModel):
    client: str
    amount: float
    due_date: str
    items: Optional[List[dict]] = []
