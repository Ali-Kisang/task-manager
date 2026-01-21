from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.api import router as api_router
from app.core.config import settings
from app.database import engine
from app.models import user, todo

# Create tables
user.Base.metadata.create_all(bind=engine)
todo.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Todo App API",
    description="A Todo application with FastAPI and PostgreSQL",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API router
app.include_router(api_router)


@app.get("/")
def read_root():
    return {"message": "Welcome to Todo App API"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}