// Note: We're not using @supabase/supabase-js as per guidelines
// Authentication will be handled through our own API endpoints
// that interact with the Supabase database via Drizzle

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
  fullName: string;
}

// Simple hash function for demonstration (in production, use bcrypt on backend)
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString();
}

class AuthService {
  private currentUser: AuthUser | null = null;

  constructor() {
    // Check for stored session
    const stored = localStorage.getItem('jerseyhub_user');
    if (stored) {
      this.currentUser = JSON.parse(stored);
    }
  }

  async signUp(credentials: SignupCredentials): Promise<AuthUser> {
    try {
      // Hash password (simplified for demo)
      const hashedPassword = simpleHash(credentials.password);
      
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...credentials,
          password: hashedPassword,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Signup failed');
      }

      const user = await response.json();
      this.currentUser = user;
      localStorage.setItem('jerseyhub_user', JSON.stringify(user));
      return user;
    } catch (error) {
      throw error;
    }
  }

  async signIn(credentials: LoginCredentials): Promise<AuthUser> {
    try {
      // Hash password (simplified for demo)
      const hashedPassword = simpleHash(credentials.password);
      
      const response = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...credentials,
          password: hashedPassword,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Sign in failed');
      }

      const user = await response.json();
      this.currentUser = user;
      localStorage.setItem('jerseyhub_user', JSON.stringify(user));
      return user;
    } catch (error) {
      throw error;
    }
  }

  async signOut(): Promise<void> {
    this.currentUser = null;
    localStorage.removeItem('jerseyhub_user');
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }
}

export const authService = new AuthService();
