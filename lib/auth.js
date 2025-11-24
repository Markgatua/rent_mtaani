// Simple authentication simulation
// In a real app, this would communicate with a backend API

// Mock users database (in a real app, this would be on the server)
const mockUsers = [
  {
    id: '1',
    username: 'janesmith',
    email: 'jane@example.com',
    password: 'password123',
    role: 'tenant',
    name: 'Jane Smith'
  },
  {
    id: '2',
    username: 'landlord1',
    email: 'landlord@example.com',
    password: 'password123',
    role: 'landlord',
    name: 'John Doe'
  },
  {
    id: '3',
    username: 'agent1',
    email: 'agent@example.com',
    password: 'password123',
    role: 'agent',
    name: 'Sarah Johnson'
  }
]

// Simulate login
export const login = (username, password, role = null) => {
  // Find user in mock database
  const user = mockUsers.find(
    u => u.username === username && u.password === password
  )

  if (!user) {
    return {
      success: false,
      error: 'Invalid username or password'
    }
  }

  // If role is specified, verify it matches
  if (role && user.role !== role) {
    return {
      success: false,
      error: `This account is registered as a ${user.role}, not a ${role}`
    }
  }

  // Store user in localStorage (simulated session)
  const userSession = {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    name: user.name,
    loggedIn: true,
    loginTime: new Date().toISOString()
  }

  localStorage.setItem('userSession', JSON.stringify(userSession))

  return {
    success: true,
    user: userSession
  }
}

// Simulate registration
export const register = (username, email, password, role) => {
  // Check if username already exists
  const existingUser = mockUsers.find(u => u.username === username || u.email === email)

  if (existingUser) {
    return {
      success: false,
      error: 'Username or email already exists'
    }
  }

  // Create new user (in real app, this would be sent to server)
  const newUser = {
    id: String(mockUsers.length + 1),
    username,
    email,
    password,
    role,
    name: username.charAt(0).toUpperCase() + username.slice(1)
  }

  // Add to mock database
  mockUsers.push(newUser)

  // Auto-login after registration
  const userSession = {
    id: newUser.id,
    username: newUser.username,
    email: newUser.email,
    role: newUser.role,
    name: newUser.name,
    loggedIn: true,
    loginTime: new Date().toISOString()
  }

  localStorage.setItem('userSession', JSON.stringify(userSession))

  return {
    success: true,
    user: userSession
  }
}

// Get current user session
export const getCurrentUser = () => {
  if (typeof window === 'undefined') return null

  try {
    const session = localStorage.getItem('userSession')
    if (!session) return null

    const userSession = JSON.parse(session)
    
    // Check if session is still valid (optional: add expiration check)
    if (!userSession.loggedIn) return null

    return userSession
  } catch (error) {
    console.error('Error getting user session:', error)
    return null
  }
}

// Logout
export const logout = () => {
  localStorage.removeItem('userSession')
  return { success: true }
}

// Check if user is logged in
export const isAuthenticated = () => {
  const user = getCurrentUser()
  return user !== null && user.loggedIn === true
}

// Get user by role
export const getUserByRole = (role) => {
  return getCurrentUser()?.role === role
}

