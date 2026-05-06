import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await axios.get('http://localhost:5000/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setCurrentUser(res.data);
        } catch (err) {
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      setCurrentUser(res.data.user);
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to log in.');
    }
  };

  const sendSignupOTP = async (email) => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/send-otp', { email });
      return res.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to send OTP.');
    }
  };

  const signup = async (name, email, password, otp) => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', { name, email, password, otp });
      localStorage.setItem('token', res.data.token);
      setCurrentUser(res.data.user);
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to sign up.');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setCurrentUser(null);
  };

  const updateBalance = (newBalance) => {
    setCurrentUser(prev => ({ ...prev, balance: newBalance }));
  };

  const value = {
    currentUser,
    login,
    signup,
    sendSignupOTP,
    logout,
    updateBalance
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
