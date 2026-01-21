print("Testing setup...")
try:
    from app.core.config import settings
    print(f" Config loaded: {settings.DATABASE_URL}")
    
    from app.database import engine
    print(" Database engine created")
    
    from fastapi import FastAPI
    print(" FastAPI imported")
    
    print("\n All imports successful!")
    print("Ready to run server...")
except Exception as e:
    print(f" Error: {e}")
    import traceback
    traceback.print_exc()
