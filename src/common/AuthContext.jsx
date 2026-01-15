import React, {
  createContext,
  useState,
  useContext,
  useEffect,
} from 'react';
import axios from 'axios';

// --- MANUAL WORKAROUND FOR X-AUTH-TOKEN ---
// As per the project guide "Manual+Setup+Guide+for+Using+x-auth-token..."
// the backend does not correctly expose the 'x-auth-token' header.
// You must manually obtain a token and paste it here.
// 1. Login using the website UI or an API tool like Postman.
// 2. Open browser developer tools (F12) -> Network tab.
// 3. Find the 'signin' request, go to the 'Response Headers' section, and copy the 'x-auth-token' value.
// 4. Paste the token value into the quotes below.
const MANUAL_AUTH_TOKEN = ''; // <-- PASTE YOUR AUTHENTICATION TOKEN HERE

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  // Initialize token based on login status flag in localStorage
  const [token, setToken] = useState(
    localStorage.getItem('token') || null
  );

  // Re-check admin status on reload if user is logged in
  useEffect(() => {
    if (token && localStorage.getItem('user')) {
      const userData = JSON.parse(
        localStorage.getItem('user')
      );
      setUser(userData);
      if (
        userData &&
        userData.roles &&
        userData.roles.includes('ADMIN')
      ) {
        setIsAdmin(true);
      }
    }
    if (token) {
      axios.defaults.headers.common['x-auth-token'] = token;
    } else {
      delete axios.defaults.headers.common['x-auth-token'];
    }
  }, [token]);

  const login = async (email, password) => {
    try {
      const response = await axios.post(
        ` https://dev-project-ecommerce.upgrad.dev/api/auth/signin`,
        {
          username: email,
          password: password,
        }
      );

      // NOTE: We IGNORE the response headers because of the backend CORS issue.
      // We use the manually set token instead. The login request still validates credentials.
      if (MANUAL_AUTH_TOKEN === '') {
        alert(
          'Authentication token has not been set. Please edit src/common/AuthContext.jsx and paste the token.'
        );
        return false;
      }

      setToken(MANUAL_AUTH_TOKEN);
      localStorage.setItem('token', MANUAL_AUTH_TOKEN);
      localStorage.setItem('isLoggedIn', 'true');

      const userData = response.data;
      setUser(userData);
      localStorage.setItem(
        'user',
        JSON.stringify(userData)
      ); // Persist user data

      if (
        userData &&
        userData.roles &&
        userData.roles.includes('ADMIN')
      ) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }

      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const signup = async (userData) => {
    try {
      await axios.post(
        ` https://dev-project-ecommerce.upgrad.dev/api/auth/signup`,
        userData
      );
      return true;
    } catch (error) {
      console.error('Signup failed:', error);
      return false;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAdmin,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
