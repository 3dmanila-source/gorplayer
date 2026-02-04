/**
 * Admin utilities for Netflix replica
 * Manages admin role detection and permissions
 */

// Admin email list - in production, this should be managed in a database
// For now, we'll use environment variables
const ADMIN_EMAILS = process.env.NEXT_PUBLIC_ADMIN_EMAILS?.split(',').map(email => email.trim()) || [];

/**
 * Check if a user email is an admin
 * @param email - User's email address
 * @returns true if user is an admin
 */
export function isAdmin(email: string | null | undefined): boolean {
    if (!email) return false;
    return ADMIN_EMAILS.includes(email.toLowerCase());
}

/**
 * Get list of admin emails (for debugging)
 */
export function getAdminEmails(): string[] {
    return ADMIN_EMAILS;
}
