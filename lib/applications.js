// Application management for tenants
// In a real app, this would communicate with a backend API

// Get all applications for current user
export const getApplications = () => {
  if (typeof window === 'undefined') return []

  try {
    const applicationsJson = localStorage.getItem('tenantApplications')
    if (!applicationsJson) return []
    
    return JSON.parse(applicationsJson)
  } catch (error) {
    console.error('Error getting applications:', error)
    return []
  }
}

// Get applications by user ID
export const getApplicationsByUserId = (userId) => {
  const allApplications = getApplications()
  return allApplications.filter(app => app.userId === userId)
}

// Create a new application
export const createApplication = (userId, propertyId, property, applicationData = {}) => {
  if (typeof window === 'undefined') return null

  try {
    const allApplications = getApplications()
    
    // Check if application already exists
    const existingApp = allApplications.find(
      app => app.userId === userId && app.propertyId === propertyId
    )

    if (existingApp) {
      return {
        success: false,
        error: 'You have already applied for this property'
      }
    }

    // Create new application
    const newApplication = {
      id: `app-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId,
      propertyId,
      property: {
        id: property.id,
        title: property.title,
        address: property.address,
        image: property.image,
        price: property.price,
        location: property.location
      },
      status: 'pending',
      submittedDate: new Date().toISOString(),
      nextStep: 'Schedule a viewing',
      applicationData: {
        preferredMoveInDate: applicationData.preferredMoveInDate || '',
        numberOfOccupants: applicationData.numberOfOccupants || '',
        message: applicationData.message || '',
        ...applicationData
      }
    }

    // Add to applications array
    allApplications.push(newApplication)
    localStorage.setItem('tenantApplications', JSON.stringify(allApplications))

    return {
      success: true,
      application: newApplication
    }
  } catch (error) {
    console.error('Error creating application:', error)
    return {
      success: false,
      error: 'Failed to create application. Please try again.'
    }
  }
}

// Update application status
export const updateApplicationStatus = (applicationId, status, nextStep = null) => {
  if (typeof window === 'undefined') return null

  try {
    const allApplications = getApplications()
    const appIndex = allApplications.findIndex(app => app.id === applicationId)

    if (appIndex === -1) {
      return {
        success: false,
        error: 'Application not found'
      }
    }

    allApplications[appIndex].status = status
    if (nextStep) {
      allApplications[appIndex].nextStep = nextStep
    }

    localStorage.setItem('tenantApplications', JSON.stringify(allApplications))

    return {
      success: true,
      application: allApplications[appIndex]
    }
  } catch (error) {
    console.error('Error updating application:', error)
    return {
      success: false,
      error: 'Failed to update application'
    }
  }
}

// Delete an application
export const deleteApplication = (applicationId) => {
  if (typeof window === 'undefined') return false

  try {
    const allApplications = getApplications()
    const filteredApplications = allApplications.filter(app => app.id !== applicationId)
    localStorage.setItem('tenantApplications', JSON.stringify(filteredApplications))
    return true
  } catch (error) {
    console.error('Error deleting application:', error)
    return false
  }
}



