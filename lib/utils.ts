/**
 * Sends a notification email to the specified customer.
 *
 * @param email - The recipient's email address.
 * @param content - The content of the email to be sent.
 * @returns A promise that resolves when the email has been "sent".
 *
 * @remarks
 * This is a mock implementation that simulates sending an email asynchronously.
 */

export async function notifyCustomer(email: string, content: string): Promise<void> {
  // Pretend this sends an email
  console.log(`Sending email to ${email}, with content: ${content}`);

  // Simulate async email sending delay
  await new Promise(resolve => setTimeout(resolve, 100));
}

// Mock user type for TypeScript
export interface User {
  id: string;
  email: string;
  role: string;
}


/**
 * Checks if the given user has permission to perform restricted actions.
 *
 * @param user - The user object to check permissions for, or null if unauthenticated.
 * @returns True if the user has 'admin' or 'staff' role, otherwise false.
 *
 * @remarks
 * This is a mock permission check for demonstration purposes.
 */
export function hasPermission(user: User | null): boolean {
  // For testing, assume users with 'admin' or 'staff' role have permission
  if (!user) return false;
  return user.role === 'admin' || user.role === 'staff';
}

/**
 * Retrieves the currently authenticated user.
 *
 * @returns The current user object if authenticated, or null otherwise.
 *
 * @remarks
 * This is a mock authentication function that always returns a sample staff user.
 */
export function getCurrentUser(): User | null {
  // For testing, return a mock staff user
  return {
    id: 'user-001',
    email: 'admin@flexride.com',
    role: 'staff'
  };
}
