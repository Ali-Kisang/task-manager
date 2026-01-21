import os
from pydantic_settings import BaseSettings
from pydantic import ConfigDict

print("🔍 Debugging Pydantic Settings...")

# Print all environment variables that might be related
print("\n1. Environment variables:")
for key, value in os.environ.items():
    if 'database' in key.lower() or 'url' in key.lower() or 'secret' in key.lower():
        print(f"   {key} = {value}")

print("\n2. Testing Settings class directly...")

class TestSettings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./todo_app.db"
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    ENVIRONMENT: str = "development"
    
    model_config = ConfigDict(
        env_file=".env",
        extra="forbid"
    )

try:
    # Try to create instance
    settings = TestSettings()
    print(f"   ✅ Success! DATABASE_URL = {settings.DATABASE_URL}")
except Exception as e:
    print(f"   ❌ Error: {e}")
    
    # Try with case-insensitive check
    print("\n3. Checking what's actually in .env file...")
    try:
        with open(".env", "r") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#"):
                    print(f"   {line}")
    except Exception as e2:
        print(f"   Error reading .env: {e2}")