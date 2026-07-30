import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';

export interface LocalUser {
  id: string;
  email: string;
  password?: string;
  username: string;
  firstName?: string;
  lastName?: string;
  full_name: string;
  avatar_url: string;
  role: 'creator' | 'business_owner' | 'agency' | 'student';
  country: string;
  bio: string;
  reputation: number;
  subscription: string;
  created_at?: string;
  updated_at?: string;
}

interface SignupData {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  country?: string;
  role?: 'creator' | 'business_owner' | 'agency' | 'student';
}

interface AuthContextType {
  user: LocalUser | null;
  session: { token: string; user: LocalUser } | null;
  profile: UserProfile | null;
  loading: boolean;
  isConfigured: boolean;
  emailVerificationPending: boolean;
  authError: string | null;
  authSuccess: string | null;
  clearMessages: () => void;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>;
  loginAsDemo: (demoEmail?: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  register: (data: SignupData) => Promise<boolean>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<boolean>;
  resetPassword: (newPassword: string) => Promise<boolean>;
  updateProfile: (data: Partial<UserProfile>) => Promise<boolean>;
  resendVerificationEmail: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_STORAGE_KEY = 'storyverse_users';
const LOGGED_IN_USER_KEY = 'loggedInUser';
const ALT_LOGGED_IN_USER_KEY = 'storyverse_logged_in_user';

const DEFAULT_USERS: LocalUser[] = [
  {
    id: 'usr_demo_1',
    email: 'creator@storyverse.ai',
    password: 'Password123!',
    username: 'alex_rivera',
    firstName: 'Alex',
    lastName: 'Rivera',
    full_name: 'Alex Rivera',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'creator',
    country: 'United States',
    bio: 'AI-first video creator & digital storyteller on StoryVerse AI.',
    reputation: 98,
    subscription: 'Pro',
    created_at: new Date().toISOString(),
  },
  {
    id: 'usr_demo_2',
    email: 'brand@storyverse.ai',
    password: 'Password123!',
    username: 'storyverse_brand',
    firstName: 'Brand',
    lastName: 'Manager',
    full_name: 'Brand Manager',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'business_owner',
    country: 'United States',
    bio: 'Managing brand sponsorships & creator campaigns.',
    reputation: 95,
    subscription: 'Enterprise',
    created_at: new Date().toISOString(),
  },
  {
    id: 'usr_demo_3',
    email: 'student@storyverse.ai',
    password: 'Password123!',
    username: 'jordan_lee',
    firstName: 'Jordan',
    lastName: 'Lee',
    full_name: 'Jordan Lee',
    avatar_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    role: 'student',
    country: 'Canada',
    bio: 'Learning AI content strategy and short-form storytelling.',
    reputation: 88,
    subscription: 'Creator Basic',
    created_at: new Date().toISOString(),
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [session, setSession] = useState<{ token: string; user: LocalUser } | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);

  const clearMessages = () => {
    setAuthError(null);
    setAuthSuccess(null);
  };

  // Helper to ensure default users are initialized in localStorage
  const getStoredUsers = (): LocalUser[] => {
    try {
      const stored = localStorage.getItem(USERS_STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
        return DEFAULT_USERS;
      }
      return JSON.parse(stored);
    } catch {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
  };

  const saveStoredUsers = (users: LocalUser[]) => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (e) {
      console.error('Error saving users to localStorage:', e);
    }
  };

  const setUserSession = (u: LocalUser | null) => {
    if (u) {
      const safeUser = { ...u };
      delete safeUser.password;
      setUser(safeUser);
      setSession({ token: `session_${safeUser.id}_${Date.now()}`, user: safeUser });
      setProfile({
        id: safeUser.id,
        full_name: safeUser.full_name,
        username: safeUser.username,
        email: safeUser.email,
        avatar_url: safeUser.avatar_url,
        role: safeUser.role,
        country: safeUser.country,
        bio: safeUser.bio,
        reputation: safeUser.reputation || 98,
        subscription: safeUser.subscription || 'Pro',
        created_at: safeUser.created_at,
      });
      try {
        localStorage.setItem(LOGGED_IN_USER_KEY, JSON.stringify(safeUser));
        localStorage.setItem(ALT_LOGGED_IN_USER_KEY, JSON.stringify(safeUser));
      } catch (e) {
        console.error('Error setting loggedInUser in localStorage:', e);
      }
    } else {
      setUser(null);
      setSession(null);
      setProfile(null);
      try {
        localStorage.removeItem(LOGGED_IN_USER_KEY);
        localStorage.removeItem(ALT_LOGGED_IN_USER_KEY);
      } catch (e) {
        console.error('Error clearing loggedInUser from localStorage:', e);
      }
    }
  };

  useEffect(() => {
    // Initial Auth Check from LocalStorage
    try {
      getStoredUsers(); // Ensure default users are seeded
      const savedUserJson = localStorage.getItem(LOGGED_IN_USER_KEY) || localStorage.getItem(ALT_LOGGED_IN_USER_KEY);
      if (savedUserJson) {
        const savedUser: LocalUser = JSON.parse(savedUserJson);
        setUserSession(savedUser);
      }
    } catch (e) {
      console.error('Error initializing LocalStorage auth:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    clearMessages();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      setAuthError('Please enter both email and password.');
      return false;
    }

    const users = getStoredUsers();
    const matched = users.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === cleanPassword
    );

    if (matched) {
      setUserSession(matched);
      setAuthSuccess(`Welcome back, ${matched.full_name || matched.username}!`);
      return true;
    }

    setAuthError('Invalid email or password.');
    return false;
  };

  const signup = async (data: SignupData): Promise<boolean> => {
    clearMessages();
    const { username, email, password, firstName, lastName, country, role } = data;

    if (!username?.trim() || !email?.trim() || !password?.trim()) {
      setAuthError('Please complete all required fields (Username, Email, Password).');
      return false;
    }

    if (!email.includes('@') || !email.includes('.')) {
      setAuthError('Please provide a valid email address.');
      return false;
    }

    if (password.length < 6) {
      setAuthError('Password must be at least 6 characters long.');
      return false;
    }

    const users = getStoredUsers();
    const cleanEmail = email.trim().toLowerCase();

    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      setAuthError('An account with this email address already exists.');
      return false;
    }

    const cleanUsername = username.trim();
    const computedFullName =
      firstName?.trim() && lastName?.trim()
        ? `${firstName.trim()} ${lastName.trim()}`
        : cleanUsername;

    const newUser: LocalUser = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      email: cleanEmail,
      password,
      username: cleanUsername,
      firstName: firstName?.trim() || '',
      lastName: lastName?.trim() || '',
      full_name: computedFullName,
      avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanUsername)}`,
      role: role || 'creator',
      country: country || 'United States',
      bio: 'Passionate content creator building on StoryVerse AI.',
      reputation: 100,
      subscription: 'Pro',
      created_at: new Date().toISOString(),
    };

    saveStoredUsers([...users, newUser]);
    setUserSession(newUser);
    setAuthSuccess(`Registration successful! Welcome, ${computedFullName}.`);
    return true;
  };

  const loginAsDemo = async (demoEmail: string = 'creator@storyverse.ai'): Promise<boolean> => {
    clearMessages();
    const users = getStoredUsers();
    let target = users.find((u) => u.email.toLowerCase() === demoEmail.toLowerCase());

    if (!target) {
      target = DEFAULT_USERS[0];
    }

    setUserSession(target);
    setAuthSuccess(`Signed in via Demo Mode as ${target.full_name}!`);
    return true;
  };

  const loginWithGoogle = async (): Promise<void> => {
    clearMessages();
    const users = getStoredUsers();
    let googleUser = users.find((u) => u.email === 'google.creator@storyverse.ai');

    if (!googleUser) {
      googleUser = {
        id: `usr_google_${Date.now()}`,
        email: 'google.creator@storyverse.ai',
        username: 'google_creator',
        full_name: 'Google Creator',
        avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        role: 'creator',
        country: 'United States',
        bio: 'Authenticated via Google OAuth.',
        reputation: 99,
        subscription: 'Pro',
        created_at: new Date().toISOString(),
      };
      saveStoredUsers([...users, googleUser]);
    }

    setUserSession(googleUser);
    setAuthSuccess('Signed in with Google!');
  };

  const logout = async (): Promise<void> => {
    clearMessages();
    setUserSession(null);
    setAuthSuccess('Logged out successfully.');
  };

  const forgotPassword = async (emailToReset: string): Promise<boolean> => {
    clearMessages();
    if (!emailToReset || !emailToReset.includes('@')) {
      setAuthError('Please enter a valid email address.');
      return false;
    }
    setAuthSuccess(`Password reset instructions sent to ${emailToReset}.`);
    return true;
  };

  const resetPassword = async (newPassword: string): Promise<boolean> => {
    clearMessages();
    if (!newPassword || newPassword.length < 6) {
      setAuthError('New password must be at least 6 characters long.');
      return false;
    }
    if (user) {
      const users = getStoredUsers();
      const updatedUsers = users.map((u) => (u.id === user.id ? { ...u, password: newPassword } : u));
      saveStoredUsers(updatedUsers);
    }
    setAuthSuccess('Your password has been updated successfully.');
    return true;
  };

  const updateProfile = async (data: Partial<UserProfile>): Promise<boolean> => {
    clearMessages();
    if (!user) return false;

    const updatedUser: LocalUser = {
      ...user,
      ...data,
      full_name: data.full_name || user.full_name,
      username: data.username || user.username,
      avatar_url: data.avatar_url || user.avatar_url,
      bio: data.bio || user.bio,
    };

    const users = getStoredUsers();
    const updatedUsers = users.map((u) => (u.id === user.id ? { ...u, ...updatedUser } : u));
    saveStoredUsers(updatedUsers);
    setUserSession(updatedUser);
    setAuthSuccess('Profile updated successfully!');
    return true;
  };

  const resendVerificationEmail = async (): Promise<boolean> => {
    setAuthSuccess('Verification email re-sent (simulated).');
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        isConfigured: true,
        emailVerificationPending: false,
        authError,
        authSuccess,
        clearMessages,
        login,
        loginAsDemo,
        signup,
        register: signup,
        loginWithGoogle,
        logout,
        forgotPassword,
        resetPassword,
        updateProfile,
        resendVerificationEmail,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
