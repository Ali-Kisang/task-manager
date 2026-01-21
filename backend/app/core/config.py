from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Database - for SQLite
    DATABASE_URL: str = "sqlite:///./todo_app.db"
    
    # JWT
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # App
    ENVIRONMENT: str = "development"
    
    class Config:
        env_file = ".env"


settings = Settings()
