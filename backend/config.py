"""
NeuroBiz AI — Backend Configuration
"""
import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    PROJECT_NAME: str = "NeuroBiz AI"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"

    # JWT
    SECRET_KEY: str = os.getenv("SECRET_KEY", "neurobiz-ai-super-secret-key-2026-change-in-production")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours

    # MongoDB
    MONGODB_URL: str = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
    DATABASE_NAME: str = os.getenv("DATABASE_NAME", "neurobiz_ai")

    # OpenAI
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")

    # CORS
    ALLOWED_ORIGINS: list = [
        "http://localhost:3000",
        "http://localhost:3001",
        "https://neurobiz.ai",
        "https://*.vercel.app",
    ]


settings = Settings()
