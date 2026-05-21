"""
NeuroBiz AI — Auth Router
"""
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from database import get_db
from models import UserCreate, UserLogin, TokenResponse, UserResponse
from services.auth import hash_password, verify_password, create_access_token, get_current_user
import datetime

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=TokenResponse)
async def register(user_data: UserCreate, db=Depends(get_db)):
    if db is None:
        # Fallback for demo without real DB
        token = create_access_token(data={"sub": "demo_user_id"})
        return {
            "access_token": token,
            "token_type": "bearer",
            "user": {
                "id": "demo_user_id",
                "name": user_data.name,
                "email": user_data.email,
                "role": "admin"
            }
        }
        
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    # Create new user
    user_dict = {
        "name": user_data.name,
        "email": user_data.email,
        "password": hash_password(user_data.password),
        "role": "admin",  # Default role
        "created_at": datetime.datetime.utcnow()
    }
    
    result = await db.users.insert_one(user_dict)
    
    # Generate token
    token = create_access_token(data={"sub": str(result.inserted_id)})
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": str(result.inserted_id),
            "name": user_dict["name"],
            "email": user_dict["email"],
            "role": user_dict["role"]
        }
    }


@router.post("/login", response_model=TokenResponse)
async def login(user_data: UserLogin, db=Depends(get_db)):
    if db is None:
        # Fallback for demo without real DB
        if user_data.email == "demo@neurobiz.ai" and user_data.password == "demo1234":
            token = create_access_token(data={"sub": "demo_user_id"})
            return {
                "access_token": token,
                "token_type": "bearer",
                "user": {
                    "id": "demo_user_id",
                    "name": "Demo User",
                    "email": "demo@neurobiz.ai",
                    "role": "admin"
                }
            }
        raise HTTPException(status_code=401, detail="Invalid email or password")

    # Find user
    user = await db.users.find_one({"email": user_data.email})
    if not user or not verify_password(user_data.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    # Generate token
    token = create_access_token(data={"sub": str(user["_id"])})
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"],
            "role": user.get("role", "admin")
        }
    }


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return current_user
