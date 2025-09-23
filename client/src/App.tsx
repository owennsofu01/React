import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './AuthPage';
import HomePage from './HomePage';

// A simple utility to check if a token exists in local storage
const isAuthenticated = () => {
  return localStorage.getItem('token') !== null;
};

// The ProtectedRoute component is the gatekeeper
interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  if (!isAuthenticated()) {
    // Redirect to the login page if not authenticated
    return <Navigate to="/auth" replace />;
  }
  // Otherwise, render the child component (e.g., HomePage)
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* The public route for login and registration */}
        <Route path="/auth" element={<AuthPage />} />

        {/* The protected route for the home page */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        
        {/* A catch-all route for any undefined paths */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;