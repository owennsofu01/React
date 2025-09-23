import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';

const AuthPage: React.FC = () => {
  const [message, setMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoginView, setIsLoginView] = useState<boolean>(true);
  const [passwordError, setPasswordError] = useState<boolean>(false);
  const navigate = useNavigate();

  // Function to handle the registration form submission
  const handleRegister = async (e: React.FormEvent<HTMLFormElement>, username: string, email: string, password: string) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setPasswordError(false);

    if (password.length < 8) {
      setPasswordError(true);
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage('Registration successful! Please log in to continue.');
        setIsLoginView(true);
      } else {
        setMessage(`Registration failed: ${data.message || 'Unknown error'}`);
      }
    } catch (error: any) {
      setMessage(`An error occurred: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to handle the login form submission
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>, email: string, password: string) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    try {
      const response = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok && data.token) {
        // Store the token and redirect
        localStorage.setItem('token', data.token);
        setMessage('Login successful!');
        navigate('/'); // Redirect to the home page
      } else {
        setMessage(`Login failed: ${data.message || 'Invalid credentials'}`);
      }
    } catch (error: any) {
      setMessage(`An error occurred: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4 font-sans">
      {isLoginView ? (
        <LoginPage
          onLogin={handleLogin}
          onSwitchToRegister={() => setIsLoginView(false)}
          message={message}
          isLoading={isLoading}
          isLoggedIn={false} // isLoggedIn is now managed by the token in local storage
          testProtectedRoute={() => {}} // Not needed here anymore
        />
      ) : (
        <RegisterPage
          onRegister={handleRegister}
          onSwitchToLogin={() => setIsLoginView(true)}
          message={message}
          isLoading={isLoading}
          passwordError={passwordError}
        />
      )}
    </div>
  );
};

export default AuthPage;