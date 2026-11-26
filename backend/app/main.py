from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import db_manager
from app.routes.auth_routes import router as auth_router
from app.routes.resume_routes import router as resume_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await db_manager.connect()
    yield
    # Shutdown
    await db_manager.close()

app = FastAPI(
    title="AI Resume Pro API",
    description="Backend engine for AI Resume Enhancement Assistant",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(resume_router)

@app.get("/api/health")
async def health_check():
    return {
        "status": "online",
        "service": "AI Resume Pro",
        "database_mode": "fallback_document_store" if db_manager.is_fallback else "mongodb",
        "timestamp": "active"
    }
