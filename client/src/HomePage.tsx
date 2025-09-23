import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const [message, setMessage] = useState<string>('');
  const navigate = useNavigate();
  
  // A helper function to get the token
  const getToken = (): string | null => {
    return localStorage.getItem('token');
  };

  // Function to test the protected profile route
  const testProtectedRoute = async () => {
    const token = getToken();
    if (!token) {
      setMessage('No token found. Please log in first.');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/api/profile', {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(`Protected route access successful! Message: "${data.message}" for User ID: ${data.user_id}`);
      } else {
        setMessage(`Protected route access failed: ${data.message || 'Unauthorized'}`);
      }
    } catch (error: any) {
      setMessage(`An error occurred while testing the protected route: ${error.message}`);
    }
  };

  // Function to handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/auth');
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg border border-gray-200 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Welcome Home!</h1>
        <p className="text-gray-600 mb-4">You are now logged in and have access to protected content.</p>
        
        <div className="space-y-4">
          <button
            onClick={testProtectedRoute}
            className="w-full py-2 px-4 rounded-lg font-semibold text-white bg-green-500 hover:bg-green-600 transition-all duration-200"
          >
            Test Protected Route
          </button>
          <button
            onClick={handleLogout}
            className="w-full py-2 px-4 rounded-lg font-semibold text-white bg-red-500 hover:bg-red-600 transition-all duration-200"
          >
            Logout
          </button>
        </div>

        {message && (
          <div className={`mt-6 p-4 rounded-lg font-medium text-sm text-center ${message.startsWith('Protected') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;