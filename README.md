# 🚀 Todo Manager Full-Stack Application

## 📋 Project Overview

In this project, I demonstrated how to build a **complete full-stack web application** using modern technologies. This Todo Manager application features user authentication, task management, and a responsive UI with animations.

## 🎯 What I Demonstrated

### 🔧 **Backend Development**
- Built a robust REST API with **FastAPI** (Python)
- Implemented **JWT-based authentication** with secure password hashing
- Designed **SQLAlchemy ORM models** for PostgreSQL/SQLite
- Created **Pydantic schemas** for request/response validation
- Implemented **dependency injection** for clean architecture
- Configured **CORS middleware** for frontend-backend communication

### 🎨 **Frontend Development**
- Built a responsive UI with **React.js** and **Vite**
- Implemented **client-side routing** with React Router
- Created **reusable components** with TailwindCSS v4
- Added smooth animations with **Framer Motion**
- Managed global state with **React Context API**
- Implemented **form handling** with React Hook Form
- Made API calls with **Axios** interceptors

### 🔐 **Security Features**
- Secure password hashing with **bcrypt**
- JWT token authentication with expiration
- Protected API endpoints with middleware
- Input validation on both frontend and backend
- Secure environment variable management

### 📁 **Project Structure Best Practices**
```
tasksManager/
├── backend/          # FastAPI application
│   ├── app/         # Application code
│   ├── venv/        # Python virtual environment
│   └── requirements.txt
└── frontend/        # React application
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/      # Page components
    │   ├── contexts/   # React contexts
    │   ├── hooks/      # Custom hooks
    │   └── api/        # API configuration
    └── package.json
```

## 🛠️ **Technologies Used**

### **Backend Stack**
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **PostgreSQL/SQLite** - Database systems
- **Pydantic** - Data validation and settings management
- **Python-JOSE** - JWT implementation
- **Alembic** - Database migrations
- **Uvicorn** - ASGI server

### **Frontend Stack**
- **React.js** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS v4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hook Form** - Form management
- **Lucide React** - Icon library

## 🚀 **Key Features**

### **User Authentication**
- User registration with email validation
- Secure login with JWT tokens
- Protected routes and API endpoints
- User profile management

### **Todo Management**
- Create, Read, Update, Delete todos
- Mark todos as complete/incomplete
- Filter todos by status (all/pending/completed)
- Real-time statistics and progress tracking

### **UI/UX Features**
- Responsive design for all devices
- Smooth animations and transitions
- Loading states and error handling
- Clean, modern interface
- Dark/light mode ready (extensible)

## 📦 **Installation & Setup**

### **Prerequisites**
- Python 3.11+
- Node.js 18+
- PostgreSQL (optional, SQLite included)
- Git

### **Backend Setup**
```bash
# Clone the repository
git clone <repository-url>
cd tasksManager/backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Edit .env with your settings

# Run the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### **Frontend Setup**
```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🔧 **Environment Variables**

### **Backend (.env)**
```env
DATABASE_URL=sqlite:///./todo_app.db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
ENVIRONMENT=development
```

### **Frontend (.env)**
```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

## 🏗️ **API Documentation**

Once the backend is running, access:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### **Main Endpoints**
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/auth/me` - Get current user
- `GET /api/v1/todos` - Get all todos
- `POST /api/v1/todos` - Create todo
- `PUT /api/v1/todos/{id}` - Update todo
- `DELETE /api/v1/todos/{id}` - Delete todo

## 🧪 **Testing the Application**

1. **Register a new user** through the frontend or Swagger UI
2. **Login** with your credentials
3. **Create todos** and manage your tasks
4. **Update profile** information
5. **Filter todos** by completion status

## 🎨 **UI Components**

### **Reusable Components**
- `Button` - Custom button with variants
- `Input` - Form input with validation
- `Modal` - Reusable modal dialog
- `LoadingSpinner` - Loading indicators
- `PrivateRoute` - Protected route component

### **Layout Components**
- `Layout` - Main application layout
- `Header` - Navigation header with auth state
- `Footer` - Application footer

### **Todo Components**
- `TodoList` - Display list of todos
- `TodoItem` - Individual todo with actions
- `TodoForm` - Create/Edit todo form
- `TodoFilter` - Filter todos by status

## 🔄 **State Management**

### **React Context**
- `AuthContext` - Manage authentication state
- User information
- Login/Logout functions
- Token management

### **Custom Hooks**
- `useAuth` - Access authentication context
- `useTodos` - Manage todo state and operations
- `useLocalStorage` - Persist data locally

## 📱 **Responsive Design**

The application is fully responsive:
- **Mobile**: Single column layout
- **Tablet**: Adjusted spacing and sizing
- **Desktop**: Multi-column layouts with optimal spacing

## 🚢 **Deployment**

### **Backend Deployment Options**
- **Docker**: Containerize with PostgreSQL
- **Render/Easy Deploy**: One-click deployment
- **Vercel**: Serverless deployment
- **AWS/GCP**: Cloud deployment

### **Frontend Deployment**
- **Vercel**: Automatic deployment from Git
- **Netlify**: Simple static hosting
- **GitHub Pages**: Free hosting for static sites

## 🔧 **Development Scripts**

### **Backend**
```bash
# Run with auto-reload
uvicorn app.main:app --reload

# Run production
uvicorn app.main:app --host 0.0.0.0 --port 8000

# Run tests
pytest
```

### **Frontend**
```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📚 **Learning Outcomes**

Through this project, I demonstrated:

1. **Full-Stack Development**: Building both frontend and backend from scratch
2. **API Design**: RESTful API design with proper status codes and error handling
3. **Authentication**: Implementing secure auth with JWT and bcrypt
4. **Database Design**: ORM modeling and migrations
5. **State Management**: React context and custom hooks
6. **UI/UX Design**: Creating intuitive interfaces with animations
7. **DevOps**: Environment configuration and deployment setup
8. **Code Organization**: Modular architecture and separation of concerns

## 🐛 **Troubleshooting**

### **Common Issues**

1. **Database connection errors**: Check `.env` file and database URL
2. **CORS errors**: Verify CORS origins in backend configuration
3. **Import errors**: Ensure virtual environment is activated
4. **Port conflicts**: Change ports in respective configurations

### **Solutions**
```bash
# Clear Python cache
find . -name "__pycache__" -type d -exec rm -rf {} +
find . -name "*.pyc" -delete

# Reinstall dependencies
pip install -r requirements.txt
npm install
```

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 **License**

This project is open source and available under the [MIT License](LICENSE).

## 🙏 **Acknowledgments**

- **FastAPI** team for the excellent documentation
- **React** community for comprehensive resources
- **TailwindCSS** for the utility-first CSS approach
- All open-source contributors whose packages made this project possible

## 📞 **Contact**

For questions or feedback, please open an issue in the repository or contact the maintainer.

---

**Happy Coding!** 🚀

*This project showcases modern full-stack development practices and can serve as a template for building similar applications.*