"""
NeuroBiz AI — AI Router
"""
from fastapi import APIRouter, Depends, HTTPException
from models import ChatMessage, ChatResponse, InsightRequest, WebsiteRequest
from services.auth import get_current_user
from services.ai import generate_business_insights, generate_chat_response, generate_website
import datetime

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(data: ChatMessage, current_user: dict = Depends(get_current_user)):
    try:
        response = generate_chat_response(data.message, data.conversation_history)
        return {
            "response": response,
            "model": "neurobiz-chat-v2",
            "timestamp": datetime.datetime.utcnow().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/insights")
async def insights_endpoint(data: InsightRequest, current_user: dict = Depends(get_current_user)):
    try:
        insights = generate_business_insights(data.context, data.type)
        return {
            "success": True,
            "insights": insights,
            "generated_at": datetime.datetime.utcnow().isoformat(),
            "model": "neurobiz-insights-v2"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/website")
async def website_endpoint(data: WebsiteRequest, current_user: dict = Depends(get_current_user)):
    try:
        website_data = generate_website(data.prompt)
        return {
            "success": True,
            **website_data,
            "model": "neurobiz-webgen-v1",
            "generated_at": datetime.datetime.utcnow().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
