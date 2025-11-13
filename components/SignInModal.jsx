'use client'

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Eye, EyeOff } from 'lucide-react';

const signInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const joinSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  role: z.enum(['tenant', 'agent', 'landlord'], {
    required_error: 'Please select a role',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const SignInModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const signInForm = useForm({
    resolver: zodResolver(signInSchema),
  });

  const joinForm = useForm({
    resolver: zodResolver(joinSchema),
  });

  const onSignInSubmit = (data) => {
    console.log('Sign In:', data);
    // Mock authentication
    alert(`Signed in as ${data.email}`);
    onClose();
  };

  const onJoinSubmit = (data) => {
    console.log('Join:', data);
    // Mock registration
    alert(`Joined as ${data.role} with email ${data.email}`);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">
            {activeTab === 'signin' ? 'Sign In' : 'Join Now'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="flex mb-6">
            <button
              onClick={() => setActiveTab('signin')}
              className={`flex-1 py-2 px-4 text-center font-medium rounded-l-md ${
                activeTab === 'signin'
                  ? 'bg-[#93c15f] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('join')}
              className={`flex-1 py-2 px-4 text-center font-medium rounded-r-md ${
                activeTab === 'join'
                  ? 'bg-[#93c15f] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Join Now
            </button>
          </div>

          {activeTab === 'signin' ? (
            <form onSubmit={signInForm.handleSubmit(onSignInSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  {...signInForm.register('email')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
                  placeholder="Enter your email"
                />
                {signInForm.formState.errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {signInForm.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...signInForm.register('password')}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {signInForm.formState.errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {signInForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#93c15f] text-white py-2 px-4 rounded-md hover:bg-[#7ba84f] focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
              >
                Sign In
              </button>
            </form>
          ) : (
            <form onSubmit={joinForm.handleSubmit(onJoinSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  {...joinForm.register('email')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
                  placeholder="Enter your email"
                />
                {joinForm.formState.errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {joinForm.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...joinForm.register('password')}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
                    placeholder="Create a password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {joinForm.formState.errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {joinForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    {...joinForm.register('confirmPassword')}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {joinForm.formState.errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {joinForm.formState.errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Join as
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="tenant"
                      {...joinForm.register('role')}
                      className="mr-2"
                    />
                    <span className="text-sm">Tenant - Pay rent and manage maintenance</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="agent"
                      {...joinForm.register('role')}
                      className="mr-2"
                    />
                    <span className="text-sm">Agent - Manage properties and collect rent</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="landlord"
                      {...joinForm.register('role')}
                      className="mr-2"
                    />
                    <span className="text-sm">Landlord - Own properties and track finances</span>
                  </label>
                </div>
                {joinForm.formState.errors.role && (
                  <p className="text-red-500 text-sm mt-1">
                    {joinForm.formState.errors.role.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#93c15f] text-white py-2 px-4 rounded-md hover:bg-[#7ba84f] focus:outline-none focus:ring-2 focus:ring-[#93c15f]"
              >
                Join Now
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignInModal;
