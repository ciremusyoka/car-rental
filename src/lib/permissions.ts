import { getCurrentUser, hasPermission } from "./utils"

export type RentalPermissionResponse = {
  success: boolean;
  error?: string;
}

/**
 * Check if the current user has permission to return a rental.
 * 
 * @returns {RentalPermissionResponse} - Object indicating permission status
*/
export function canReturnRental(): RentalPermissionResponse {
  const currentUser = getCurrentUser()
  if (!currentUser) {
    return {
      success: false,
      error: 'Authentication required'
    }
  }

  if (!hasPermission(currentUser)) {
    return {
      success: false,
      error: 'Insufficient permissions to process rental returns'
    }
  }

  return {
    success: true,
  }
}