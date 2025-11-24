'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, ArrowLeft, Home, UserCheck, Users, AlertCircle, CheckCircle2 } from 'lucide-react'
import { login, register } from '@/lib/auth'

const signInSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

const registerSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

// Create a wrapper component that uses useSearchParams
function LoginPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [selectedRole, setSelectedRole] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    const role = searchParams.get('role')
    if (role && ['landlord', 'agent', 'tenant'].includes(role)) {
      setSelectedRole(role)
    }
  }, [searchParams])

  // Get redirect URL from query params
  const getRedirectUrl = () => {
    const redirect = searchParams.get('redirect')
    if (redirect) return redirect
    
    // Default redirect based on role
    if (selectedRole === 'tenant') {
      return '/dashboard/tenant'
    } else if (selectedRole === 'landlord') {
      return '/'
    } else if (selectedRole === 'agent') {
      return '/'
    }
    return '/'
  }

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId)
    // Update URL without page reload
    router.push(`/login?role=${roleId}`, { scroll: false })
  }

  const roles = [
    {
      id: 'landlord',
      label: 'Landlord',
      description: 'I own properties and want to list them for rent',
      icon: Home,
      color: 'bg-[#1e3a5f] hover:bg-[#2a4a6f]',
    },
    {
      id: 'agent',
      label: 'Agent',
      description: 'I help landlords and tenants find properties',
      icon: UserCheck,
      color: 'bg-[#93c15f] hover:bg-[#7ba84f]',
    },
    {
      id: 'tenant',
      label: 'Tenant',
      description: 'I am looking for a property to rent',
      icon: Users,
      color: 'bg-[#718ba1] hover:bg-[#5a7080]',
    },
  ]

  const roleInfo = {
    landlord: { label: 'Landlord', icon: Home, color: 'bg-[#1e3a5f]' },
    agent: { label: 'Agent', icon: UserCheck, color: 'bg-[#93c15f]' },
    tenant: { label: 'Tenant', icon: Users, color: 'bg-[#718ba1]' },
  }

  const loginForm = useForm({
    resolver: zodResolver(signInSchema),
  })

  const registerForm = useForm({
    resolver: zodResolver(registerSchema),
  })

  const onLoginSubmit = async (data) => {
    // Clear previous messages
    setErrorMessage('')
    setSuccessMessage('')
    setIsLoading(true)

    try {
      // Check if role is selected
      if (!selectedRole) {
        setErrorMessage('Please select your role first')
        setIsLoading(false)
        return
      }

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800))

      // Attempt login
      const result = login(data.username, data.password, selectedRole)

      if (result.success) {
        setSuccessMessage(`Welcome back, ${result.user.name}!`)
        
        // Redirect after short delay to show success message
        setTimeout(() => {
          const redirectUrl = getRedirectUrl()
          router.push(redirectUrl)
        }, 1000)
      } else {
        setErrorMessage(result.error || 'Login failed. Please try again.')
        setIsLoading(false)
      }
    } catch (error) {
      setErrorMessage('An error occurred. Please try again.')
      setIsLoading(false)
    }
  }

  const onRegisterSubmit = async (data) => {
    // Clear previous messages
    setErrorMessage('')
    setSuccessMessage('')
    setIsLoading(true)

    try {
      // Check if role is selected
      if (!selectedRole) {
        setErrorMessage('Please select your role first')
        setIsLoading(false)
        return
      }

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Attempt registration
      const result = register(data.username, data.email, data.password, selectedRole)

      if (result.success) {
        setSuccessMessage(`Account created successfully! Welcome, ${result.user.name}!`)
        
        // Redirect after short delay to show success message
        setTimeout(() => {
          const redirectUrl = getRedirectUrl()
          router.push(redirectUrl)
        }, 1500)
      } else {
        setErrorMessage(result.error || 'Registration failed. Please try again.')
        setIsLoading(false)
      }
    } catch (error) {
      setErrorMessage('An error occurred. Please try again.')
      setIsLoading(false)
    }
  }

  const handleSocialLogin = (provider) => {
    console.log(`Sign in with ${provider}`)
    // TODO: Implement social login
    alert(`Sign in with ${provider}`)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Section - Background Image with Get Started */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/new-appartment.jpg"
            alt="Property"
            className="w-full h-full object-cover"
          />
          {/* Blur Overlay */}
          <div className="absolute inset-0 backdrop-blur-md bg-black/20"></div>
        </div>
        
        {/* Content Overlay */}
        <div className="relative z-10 flex flex-col justify-end p-12 text-white">
          <h2 className="text-5xl font-bold mb-8 text-[#1e3a5f] drop-shadow-lg">
            GET STARTED
          </h2>
          
          {/* Social Login Buttons */}
          <div className="space-y-4">
            <button
              onClick={() => handleSocialLogin('Google')}
              className="w-full bg-[#1e3a5f] text-white py-3 px-6 rounded-md hover:bg-[#2a4a6f] transition-colors font-medium text-left"
            >
              SIGN IN WITH GOOGLE
            </button>
            <button
              onClick={() => handleSocialLogin('GitHub')}
              className="w-full bg-[#1e3a5f] text-white py-3 px-6 rounded-md hover:bg-[#2a4a6f] transition-colors font-medium text-left"
            >
              SIGN IN WITH GITHUB
            </button>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="w-full lg:w-1/2 bg-[#f5f5f5] flex flex-col">
        {/* Top Bar with Back Button and Tabs */}
        <div className="flex justify-between items-center p-6">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[#1e3a5f] hover:text-[#2a4a6f] transition-colors font-medium"
          >
            <ArrowLeft size={20} />
            <span className="hidden sm:inline">Back to Property</span>
            <span className="sm:hidden">Back</span>
          </button>
          
          {/* Home Link */}
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-[#1e3a5f] hover:text-[#2a4a6f] transition-colors font-medium"
          >
            <Home size={20} />
            <span className="hidden sm:inline">Home</span>
          </button>
        </div>
        
        {/* Tabs - Top Right - Only show when role is selected */}
        {selectedRole && (
          <div className="flex justify-end px-6 pb-2 gap-2">
            <button
              onClick={() => setActiveTab('login')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'login'
                  ? 'bg-[#1e3a5f] text-white'
                  : 'bg-white text-[#1e3a5f] hover:bg-gray-100'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'register'
                  ? 'bg-[#1e3a5f] text-white'
                  : 'bg-white text-[#1e3a5f] hover:bg-gray-100'
              }`}
            >
              Register
            </button>
          </div>
        )}

        {/* Form Container */}
        <div className="flex-1 flex items-center justify-center px-8 pb-12">
          <div className="w-full max-w-md">
            {/* Role Selection - Show if no role selected */}
            {!selectedRole ? (
              <div className="space-y-6">
                <h1 className="text-4xl font-bold text-[#1e3a5f] mb-4 text-center">
                  Choose Your Role
                </h1>
                <p className="text-gray-600 mb-8 text-center">
                  Please select your role to continue with login or registration
                </p>

                {/* Role Cards */}
                <div className="grid grid-cols-1 gap-4">
                  {roles.map((role) => {
                    const IconComponent = role.icon
                    return (
                      <button
                        key={role.id}
                        onClick={() => handleRoleSelect(role.id)}
                        className={`${role.color} text-white p-6 rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex flex-col items-center text-center space-y-3`}
                      >
                        <IconComponent size={48} className="text-white" />
                        <h3 className="text-xl font-bold">{role.label}</h3>
                        <p className="text-sm opacity-90">{role.description}</p>
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : (
              <>
                {/* Role Badge with Change Option */}
                <div className="mb-6 flex justify-center items-center gap-3">
                  <div className={`${roleInfo[selectedRole].color} text-white px-4 py-2 rounded-full flex items-center gap-2`}>
                    {React.createElement(roleInfo[selectedRole].icon, { size: 20 })}
                    <span className="font-medium">{roleInfo[selectedRole].label}</span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedRole(null)
                      setErrorMessage('')
                      setSuccessMessage('')
                      router.push('/login', { scroll: false })
                    }}
                    className="text-[#1e3a5f] hover:text-[#2a4a6f] text-sm font-medium underline"
                  >
                    Change
                  </button>
                </div>

                {/* Title */}
                <h1 className="text-4xl font-bold text-[#1e3a5f] mb-6">
                  {activeTab === 'login' ? 'Login' : 'Register'}
                </h1>

                {/* Demo Credentials Info */}
                {activeTab === 'login' && (
                  <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-blue-900 text-sm font-medium mb-2">Demo Credentials:</p>
                    <p className="text-blue-700 text-xs mb-1">Username: <span className="font-mono font-semibold">janesmith</span> | Password: <span className="font-mono font-semibold">password123</span></p>
                    <p className="text-blue-700 text-xs">Or register a new account with any username and email</p>
                  </div>
                )}

                {/* Success Message */}
                {successMessage && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 animate-fade-in">
                    <CheckCircle2 className="text-green-600 flex-shrink-0" size={20} />
                    <p className="text-green-800 text-sm font-medium">{successMessage}</p>
                  </div>
                )}

                {/* Error Message */}
                {errorMessage && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 animate-fade-in">
                    <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
                    <p className="text-red-800 text-sm font-medium">{errorMessage}</p>
                  </div>
                )}

            {/* Login Form */}
            {activeTab === 'login' ? (
              <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-8">
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    {...loginForm.register('username')}
                    className="w-full bg-transparent border-0 border-b-2 border-[#1e3a5f] focus:outline-none focus:border-[#1e3a5f] pb-2 text-[#1e3a5f] placeholder-gray-400"
                    placeholder="Enter your username"
                  />
                  {loginForm.formState.errors.username && (
                    <p className="text-red-500 text-sm mt-1">
                      {loginForm.formState.errors.username.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      {...loginForm.register('password')}
                      className="w-full bg-transparent border-0 border-b-2 border-[#1e3a5f] focus:outline-none focus:border-[#1e3a5f] pb-2 pr-10 text-[#1e3a5f] placeholder-gray-400"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-0 bottom-2 text-[#1e3a5f] hover:text-[#2a4a6f]"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {loginForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#1e3a5f] text-white py-3 px-6 rounded-md hover:bg-[#2a4a6f] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Signing in...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>
            ) : (
              /* Register Form */
              <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-8">
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    {...registerForm.register('username')}
                    className="w-full bg-transparent border-0 border-b-2 border-[#1e3a5f] focus:outline-none focus:border-[#1e3a5f] pb-2 text-[#1e3a5f] placeholder-gray-400"
                    placeholder="Enter your username"
                  />
                  {registerForm.formState.errors.username && (
                    <p className="text-red-500 text-sm mt-1">
                      {registerForm.formState.errors.username.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    {...registerForm.register('email')}
                    className="w-full bg-transparent border-0 border-b-2 border-[#1e3a5f] focus:outline-none focus:border-[#1e3a5f] pb-2 text-[#1e3a5f] placeholder-gray-400"
                    placeholder="Enter your email"
                  />
                  {registerForm.formState.errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {registerForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      {...registerForm.register('password')}
                      className="w-full bg-transparent border-0 border-b-2 border-[#1e3a5f] focus:outline-none focus:border-[#1e3a5f] pb-2 pr-10 text-[#1e3a5f] placeholder-gray-400"
                      placeholder="Create a password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-0 bottom-2 text-[#1e3a5f] hover:text-[#2a4a6f]"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {registerForm.formState.errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {registerForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      {...registerForm.register('confirmPassword')}
                      className="w-full bg-transparent border-0 border-b-2 border-[#1e3a5f] focus:outline-none focus:border-[#1e3a5f] pb-2 pr-10 text-[#1e3a5f] placeholder-gray-400"
                      placeholder="Confirm your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-0 bottom-2 text-[#1e3a5f] hover:text-[#2a4a6f]"
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {registerForm.formState.errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1">
                      {registerForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#1e3a5f] text-white py-3 px-6 rounded-md hover:bg-[#2a4a6f] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating account...
                    </>
                  ) : (
                    'Sign Up'
                  )}
                </button>
              </form>
            )}

            {/* Mobile Social Login Buttons */}
            <div className="mt-8 lg:hidden space-y-4">
              <div className="text-center text-sm text-gray-600 mb-4">Or continue with</div>
              <button
                onClick={() => handleSocialLogin('Google')}
                className="w-full bg-[#1e3a5f] text-white py-3 px-6 rounded-md hover:bg-[#2a4a6f] transition-colors font-medium"
              >
                SIGN IN WITH GOOGLE
              </button>
              <button
                onClick={() => handleSocialLogin('GitHub')}
                className="w-full bg-[#1e3a5f] text-white py-3 px-6 rounded-md hover:bg-[#2a4a6f] transition-colors font-medium"
              >
                SIGN IN WITH GITHUB
              </button>
            </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Main component with Suspense boundary
export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5f5]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#1e3a5f] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#1e3a5f]">Loading login page...</p>
        </div>
      </div>
    }>
      <LoginPageContent />
    </Suspense>
  )
}