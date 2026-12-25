import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.get('http://localhost:5000/api/auth/me', { headers: { 'x-auth-token': token } })
        .then(res => {
          setUser({ token, name: res.data.name, email: res.data.email });
        })
        .catch(() => {
          localStorage.removeItem('token');
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
    const token = res.data.token;
    localStorage.setItem('token', token);
    const userRes = await axios.get('http://localhost:5000/api/auth/me', { headers: { 'x-auth-token': token } });
    setUser({ token, name: userRes.data.name, email: userRes.data.email });
    return res.data;
  };

  const register = async (name, email, password) => {
    const res = await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
    const token = res.data.token;
    localStorage.setItem('token', token);
    const userRes = await axios.get('http://localhost:5000/api/auth/me', { headers: { 'x-auth-token': token } });
    setUser({ token, name: userRes.data.name, email: userRes.data.email });
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
