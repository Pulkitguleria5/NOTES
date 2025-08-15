import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import AuthForm from '../components/AuthForm';

const Auth = () => {
  const [mode, setMode] = useState('login');
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header with theme toggle only */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end">
            <button
              onClick={toggleTheme}
              className="btn btn-secondary p-2"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome to Note Taking App
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Create, edit, and organize your personal notes
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1 border border-gray-300 dark:border-gray-600">
            <button
              onClick={() => setMode('login')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                mode === 'login' 
                  ? 'bg-primary-600 text-white shadow-sm' 
                  : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setMode('register')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                mode === 'register' 
                  ? 'bg-primary-600 text-white shadow-sm' 
                  : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Register
            </button>
          </div>
        </div>

        <AuthForm mode={mode} />
      </div>
    </div>
  );
};

export default Auth; 