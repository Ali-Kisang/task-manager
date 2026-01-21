import { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../api';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  // Check if user is logged in on mount
  const token = localStorage.getItem('token');
  const userData = localStorage.getItem('user');
  
  if (token && userData) {
    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      authAPI.get('/auth/me')
        .then(response => {
          // Update user data if needed
          if (JSON.stringify(response.data) !== userData) {
            localStorage.setItem('user', JSON.stringify(response.data));
            setUser(response.data);
          }
        })
        .catch(error => {
          console.error('Token validation failed:', error);
          // Token is invalid, clear storage
          localStorage.clear();
          delete authAPI.defaults.headers.common['Authorization'];
          setUser(null);
        });
    } catch (error) {
      console.error('Error parsing user data:', error);
      localStorage.clear();
    }
  }
  setLoading(false);
}, []);

 const login = async (emailOrUsername, password) => {
  try {
    console.log('🔍 Login attempt for:', emailOrUsername);
    
    // FastAPI OAuth2 expects form-urlencoded with username and password
    const formData = new URLSearchParams();
    formData.append('username', emailOrUsername); // This can be email or username
    formData.append('password', password);
    
    console.log('📤 Sending to /auth/login:', formData.toString());
    
    const response = await authAPI.post('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    
    console.log('✅ Login response:', response.data);
    
    // Extract token - your backend returns access_token
    const token = response.data.access_token;
    
    if (!token) {
      throw new Error('No access_token received from server');
    }
    
    // Store token immediately
    localStorage.setItem('token', token);
    authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    
    // Now fetch user data from /auth/me
    console.log('🔄 Fetching user data from /auth/me...');
    const userResponse = await authAPI.get('/auth/me');
    console.log('✅ User data response:', userResponse.data);
    
    const userData = userResponse.data;
    
    // Store user data
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    
    console.log('✅ Login successful, user set:', userData);
    
    return { 
      user: userData, 
      token: token 
    };
    
  } catch (error) {
    console.error('❌ Login failed:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
      config: error.config
    });
    
    // Clear any invalid data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete authAPI.defaults.headers.common['Authorization'];
    setUser(null);
    
    // Provide user-friendly error message
    let errorMessage = 'Login failed';
    
    if (error.response?.status === 422) {
      errorMessage = 'Invalid request format. Please check your input.';
    } else if (error.response?.status === 401) {
      errorMessage = 'Incorrect username or password.';
    } else if (error.response?.data?.detail) {
      errorMessage = error.response.data.detail;
    } else if (error.message.includes('Network Error')) {
      errorMessage = 'Cannot connect to server. Please check your connection.';
    }
    
    throw new Error(errorMessage);
  }
};

 const register = async (userData) => {
  try {
    console.log('📝 Registration attempt:', userData);
    
    // Ensure all required fields are present
    const registrationData = {
      email: userData.email,
      username: userData.username, // Make sure this is included!
      password: userData.password,
      full_name: userData.full_name || '',
    };
    
    console.log('📤 Sending registration data:', registrationData);
    
    const response = await authAPI.post('/auth/register', registrationData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    console.log('✅ Registration response:', response.data);
    return response.data;
    
  } catch (error) {
    console.error('❌ Registration error:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
    
    // Handle specific registration errors
    let errorMessage = 'Registration failed';
    
    if (error.response?.status === 400) {
      if (error.response.data?.detail) {
        errorMessage = error.response.data.detail;
      } else if (error.response.data?.email) {
        errorMessage = `Email error: ${error.response.data.email}`;
      } else if (error.response.data?.username) {
        errorMessage = `Username error: ${error.response.data.username}`;
      }
    }
    
    throw new Error(errorMessage);
  }
};
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete authAPI.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const updateUser = (userData) => {
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};