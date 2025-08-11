/**
 * Mock helper functions for the car rental server action
 */

// Mock email notification function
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

// Mock permission check function
export function hasPermission(user: User | null): boolean {
  // For testing, assume users with 'admin' or 'staff' role have permission
  if (!user) return false;
  return user.role === 'admin' || user.role === 'staff';
}

// Mock authentication function
export function getCurrentUser(): User | null {
  // For testing, return a mock staff user
  return {
    id: 'user-001',
    email: 'admin@flexride.com',
    role: 'staff'
  };
}
