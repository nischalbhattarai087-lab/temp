import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Home = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-6 py-20">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Welcome to AuthApp 🚀
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              A secure, modern authentication system built with React and Express
            </p>
            <p className="text-gray-600 mb-8">
              Sign in or create an account to get started
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-6">
        {/* Welcome Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* User Profile Card */}
          <div className="md:col-span-1 bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-6xl">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{user?.name}</h2>
              <p className="text-gray-600 break-all">{user?.email}</p>
              <div className="mt-6 p-3 bg-green-50 border border-green-300 rounded-lg">
                <p className="text-sm text-green-700 font-medium">✓ Account Verified</p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Welcome, {user?.name?.split(' ')[0]}! 👋</h2>
              <p className="text-gray-600 text-lg mb-6">
                You've successfully logged into your account. Here are some quick features:
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg">
                  <span className="text-2xl">🔒</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Secure Authentication</h3>
                    <p className="text-gray-600 text-sm">Your account is protected with industry-standard encryption</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg">
                  <span className="text-2xl">📱</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Responsive Design</h3>
                    <p className="text-gray-600 text-sm">Access your account anywhere, anytime, on any device</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                  <span className="text-2xl">⚡</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Fast & Reliable</h3>
                    <p className="text-gray-600 text-sm">Lightning-fast performance with JWT token management</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-lg">
                  <span className="text-2xl">🎨</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Modern UI</h3>
                    <p className="text-gray-600 text-sm">Beautiful and intuitive interface for best user experience</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                <p className="text-3xl font-bold text-blue-600">✓</p>
                <p className="text-gray-700 font-semibold mt-2">Account Active</p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                <p className="text-3xl font-bold text-green-600">🔐</p>
                <p className="text-gray-700 font-semibold mt-2">Secured</p>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                <p className="text-3xl font-bold text-purple-600">⭐</p>
                <p className="text-gray-700 font-semibold mt-2">Premium</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Account Information</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="mb-6">
                <label className="text-sm font-semibold text-gray-600">Full Name</label>
                <p className="text-lg text-gray-800 mt-2">{user?.name}</p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">Email Address</label>
                <p className="text-lg text-gray-800 mt-2">{user?.email}</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
              <h4 className="font-bold text-gray-800 mb-4">Security Tips</h4>
              <ul className="space-y-3 text-sm text-gray-700">
                <li>✓ Keep your password secure and unique</li>
                <li>✓ Don't share your account credentials</li>
                <li>✓ Log out when using public devices</li>
                <li>✓ Enable notifications for account activity</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
