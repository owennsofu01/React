import React, { useState } from 'react';

// Define the shape of the props for better type safety
interface LoginPageProps {
  onLogin: (e: React.FormEvent<HTMLFormElement>, email: string, password: string) => Promise<void>;
  onSwitchToRegister: () => void;
  message: string;
  isLoading: boolean;
  isLoggedIn: boolean;
  testProtectedRoute: () => Promise<void>;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onSwitchToRegister, message, isLoading, isLoggedIn, testProtectedRoute }) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg border border-gray-200">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Login</h1>
      <form onSubmit={(e) => onLogin(e, email, password)} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="loginEmail">
            Email
          </label>
          <input
            type="email"
            id="loginEmail"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="loginPassword">
            Password
          </label>
          <input
            type="password"
            id="loginPassword"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className={`w-full py-2 px-4 rounded-lg font-semibold text-white transition-all duration-200 ${
            isLoading
              ? 'bg-indigo-400 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
          }`}
          disabled={isLoading}
        >
          {isLoading ? 'Logging In...' : 'Login'}
        </button>
      </form>

      {message && (
        <div className={`mt-6 p-4 rounded-lg font-medium text-sm text-center ${message.startsWith('Login successful') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}

      {isLoggedIn && (
        <div className="mt-6 text-center">
          <p className="text-gray-600 mb-4">You are logged in! Test the protected route:</p>
          <button
            onClick={testProtectedRoute}
            className="py-2 px-4 rounded-lg font-semibold text-white bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200"
          >
            Test Protected Route
          </button>
        </div>
      )}

      <div className="mt-6 text-center">
        <button
          onClick={onSwitchToRegister}
          className="text-indigo-600 hover:text-indigo-800 transition-colors duration-200 font-medium"
        >
          Need an account? Register here.
        </button>
      </div>
    </div>
  );
};

export default LoginPage;