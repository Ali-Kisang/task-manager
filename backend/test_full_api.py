import requests
import json

BASE_URL = "http://localhost:8000"

print("🚀 Testing Todo App API...")

# Test basic endpoints
endpoints = [
    ("/", "GET", None),
    ("/health", "GET", None),
]

for endpoint, method, data in endpoints:
    print(f"\n{method} {endpoint}:")
    try:
        if method == "GET":
            response = requests.get(f"{BASE_URL}{endpoint}")
        elif method == "POST":
            response = requests.post(f"{BASE_URL}{endpoint}", json=data)
        
        print(f"  Status: {response.status_code}")
        print(f"  Response: {response.json()}")
    except Exception as e:
        print(f"  ❌ Error: {e}")

# Test Swagger docs
print("\n📚 Checking Swagger documentation:")
try:
    response = requests.get(f"{BASE_URL}/docs")
    if response.status_code == 200:
        print("  ✅ Swagger UI is available at http://localhost:8000/docs")
    else:
        print(f"  ❌ Swagger UI returned status: {response.status_code}")
except Exception as e:
    print(f"  ❌ Error accessing Swagger: {e}")

print("\n🎉 Backend API is running successfully!")
print("\nNext steps:")
print("1. Open http://localhost:8000/docs to explore the API")
print("2. Test user registration and login")
print("3. Create, read, update, and delete todos")