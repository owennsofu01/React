import React, { useState } from 'react';

// Define the shape of the props
interface RegisterPageProps {
  onRegister: (e: React.FormEvent<HTMLFormElement>, username: string, email: string, password: string) => Promise<void>;
  onSwitchToLogin: () => void;
  message: string;
  isLoading: boolean;
  passwordError: boolean;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onRegister, onSwitchToLogin, message, isLoading, passwordError }) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [username, setUsername] = useState<string>('');

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg border border-gray-200">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Register</h1>
      <form onSubmit={(e) => onRegister(e, username, email, password)} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="registerUsername">
            Username
          </label>
          <input
            type="text"
            id="registerUsername"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
            value={username}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="registerEmail">
            Email
          </label>
          <input
            type="email"
            id="registerEmail"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1" htmlFor="registerPassword">
            Password
          </label>
          <input
            type="password"
            id="registerPassword"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            required
          />
          {passwordError && (
            <p className="text-red-500 text-sm mt-1">
              Password must be at least 8 characters long.
            </p>
          )}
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
          {isLoading ? 'Registering...' : 'Register'}
        </button>
      </form>
      {message && (
        <div className={`mt-6 p-4 rounded-lg font-medium text-sm text-center ${message.startsWith('Registration successful') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}
      <div className="mt-6 text-center">
        <button
          onClick={onSwitchToLogin}
          className="text-indigo-600 hover:text-indigo-800 transition-colors duration-200 font-medium"
        >
          Already have an account? Log in here.
        </button>
      </div>
    </div>
  );
};

export default RegisterPage;