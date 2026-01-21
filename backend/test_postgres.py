import psycopg2
from app.core.config import settings

def test_connection():
    try:
        print("🔍 Testing PostgreSQL connection...")
        print(f"📊 Database: {settings.DB_NAME}")
        print(f"👤 User: {settings.DB_USER}")
        print(f"🌐 Host: {settings.DB_HOST}")
        print(f"🚪 Port: {settings.DB_PORT}")
        
        # Try to connect
        connection = psycopg2.connect(
            dbname=settings.DB_NAME,
            user=settings.DB_USER,
            password=settings.DB_PASSWORD,
            host=settings.DB_HOST,
            port=settings.DB_PORT
        )
        
        print("✅ Connection successful!")
        
        # Create a cursor
        cursor = connection.cursor()
        
        # Check PostgreSQL version
        cursor.execute("SELECT version();")
        version = cursor.fetchone()
        print(f"📋 PostgreSQL Version: {version[0]}")
        
        # List tables (should be empty for now)
        cursor.execute("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
        """)
        tables = cursor.fetchall()
        
        if tables:
            print("📁 Existing tables:")
            for table in tables:
                print(f"   - {table[0]}")
        else:
            print("📁 No tables found (expected at this stage)")
        
        cursor.close()
        connection.close()
        
    except psycopg2.OperationalError as e:
        print(f"❌ Connection failed: {e}")
        print("\n🔧 Troubleshooting steps:")
        print("1. Check if PostgreSQL service is running")
        print("2. Verify database 'todo_app' exists in pgAdmin")
        print("3. Check username/password in .env file")
        print("4. Ensure port 5432 is not blocked")
        
    except Exception as e:
        print(f"❌ Unexpected error: {e}")

if __name__ == "__main__":
    test_connection()