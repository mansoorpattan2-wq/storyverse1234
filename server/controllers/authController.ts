import { Request, Response } from 'express';
import { supabaseAdmin, isServerSupabaseConfigured } from '../config/supabase';
import { validateSignup, validateEmail, validatePassword } from '../utils/validators';
import { AuthenticatedRequest } from '../middleware/authMiddleware';

// 1. POST /api/auth/signup
export async function handleSignup(req: Request, res: Response) {
  try {
    const { email, password, confirmPassword, firstName, lastName, username, role, country } = req.body;

    const validation = validateSignup({
      email,
      password,
      confirmPassword,
      firstName,
      lastName,
      username,
      role,
      country,
    });

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: validation.errors,
      });
    }

    const fullName = `${firstName || ''} ${lastName || ''}`.trim() || email.split('@')[0];

    if (!isServerSupabaseConfigured) {
      return res.json({
        success: true,
        source: 'simulated',
        message: 'Account created successfully! Please check your email to verify your address.',
        user: {
          id: 'dev-user-' + Date.now(),
          email,
          email_confirmed_at: null,
          user_metadata: { full_name: fullName, username, role, country },
        },
      });
    }

    const appUrl = process.env.APP_URL || 'http://localhost:3000';

    const { data, error } = await supabaseAdmin.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${appUrl}/auth/callback`,
        data: {
          full_name: fullName,
          username,
          role: role || 'creator',
          country: country || 'United States',
        },
      },
    });

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    // Upsert into public.profiles
    if (data.user) {
      await supabaseAdmin.from('profiles').upsert({
        id: data.user.id,
        email: data.user.email,
        full_name: fullName,
        username,
        role: role || 'creator',
        country: country || 'United States',
        updated_at: new Date().toISOString(),
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Account registered! A verification email has been sent to your address.',
      session: data.session,
      user: data.user,
    });
  } catch (err: any) {
    console.error('Error in handleSignup:', err);
    return res.status(500).json({ success: false, error: err.message || 'Signup failed' });
  }
}

// 2. POST /api/auth/login
export async function handleLogin(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email and password are required',
      });
    }

    if (!isServerSupabaseConfigured) {
      return res.json({
        success: true,
        source: 'simulated',
        message: 'Login successful',
        session: {
          access_token: 'mock-access-token-' + Date.now(),
          refresh_token: 'mock-refresh-token',
          expires_in: 3600,
        },
        user: {
          id: 'dev-user-123',
          email,
          email_confirmed_at: new Date().toISOString(),
          user_metadata: { full_name: 'Aarav Sharma', username: 'aarav_storyverse', role: 'creator' },
        },
      });
    }

    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return res.status(401).json({ success: false, error: error.message });
    }

    // Update last_login in profiles
    if (data.user) {
      await supabaseAdmin
        .from('profiles')
        .update({ last_login: new Date().toISOString() })
        .eq('id', data.user.id);
    }

    return res.json({
      success: true,
      message: 'Login successful',
      session: data.session,
      user: data.user,
    });
  } catch (err: any) {
    console.error('Error in handleLogin:', err);
    return res.status(500).json({ success: false, error: err.message || 'Login failed' });
  }
}

// 3. POST /api/auth/logout
export async function handleLogout(req: AuthenticatedRequest, res: Response) {
  try {
    if (isServerSupabaseConfigured && req.userToken) {
      await supabaseAdmin.auth.admin.signOut(req.userToken);
    }
    return res.json({ success: true, message: 'Logged out successfully' });
  } catch (err: any) {
    console.error('Error in handleLogout:', err);
    return res.status(500).json({ success: false, error: err.message || 'Logout failed' });
  }
}

// 4. POST /api/auth/forgot-password
export async function handleForgotPassword(req: Request, res: Response) {
  try {
    const { email } = req.body;
    if (!email || !validateEmail(email)) {
      return res.status(400).json({ success: false, error: 'Please enter a valid email address' });
    }

    if (!isServerSupabaseConfigured) {
      return res.json({
        success: true,
        source: 'simulated',
        message: `Password reset instructions sent to ${email}`,
      });
    }

    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const { error } = await supabaseAdmin.auth.resetPasswordForEmail(email, {
      redirectTo: `${appUrl}/reset-password`,
    });

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    return res.json({
      success: true,
      message: 'Password reset link sent! Check your inbox for further instructions.',
    });
  } catch (err: any) {
    console.error('Error in handleForgotPassword:', err);
    return res.status(500).json({ success: false, error: err.message || 'Forgot password failed' });
  }
}

// 5. POST /api/auth/reset-password
export async function handleResetPassword(req: AuthenticatedRequest, res: Response) {
  try {
    const { newPassword } = req.body;
    const passVal = validatePassword(newPassword);

    if (!passVal.isValid) {
      return res.status(400).json({ success: false, error: passVal.message });
    }

    if (!isServerSupabaseConfigured) {
      return res.json({
        success: true,
        source: 'simulated',
        message: 'Password updated successfully',
      });
    }

    if (!req.user || !req.user.id) {
      return res.status(401).json({ success: false, error: 'Unauthorized to reset password' });
    }

    const { error } = await supabaseAdmin.auth.admin.updateUserById(req.user.id, {
      password: newPassword,
    });

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    return res.json({ success: true, message: 'Password updated successfully!' });
  } catch (err: any) {
    console.error('Error in handleResetPassword:', err);
    return res.status(500).json({ success: false, error: err.message || 'Reset password failed' });
  }
}

// 6. GET /api/auth/me
export async function handleGetMe(req: AuthenticatedRequest, res: Response) {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ success: false, error: 'Unauthenticated' });
    }

    let profile = null;
    if (isServerSupabaseConfigured) {
      const { data } = await supabaseAdmin
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      profile = data;
    } else {
      profile = {
        id: user.id,
        full_name: 'Aarav Sharma',
        username: 'aarav_storyverse',
        email: user.email,
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        role: 'creator',
        country: 'United States',
        bio: 'Building top-tier viral stories with StoryVerse AI 3.6',
        reputation: 98,
        subscription: 'pro',
      };
    }

    return res.json({
      success: true,
      user,
      profile: profile || {
        id: user.id,
        full_name: user.user_metadata?.full_name || 'StoryVerse Creator',
        username: user.user_metadata?.username || 'creator',
        email: user.email,
        role: user.user_metadata?.role || 'creator',
      },
    });
  } catch (err: any) {
    console.error('Error in handleGetMe:', err);
    return res.status(500).json({ success: false, error: err.message || 'Failed to fetch user' });
  }
}

// 7. POST /api/auth/google
export async function handleGoogleAuth(req: Request, res: Response) {
  try {
    if (!isServerSupabaseConfigured) {
      return res.json({
        success: true,
        source: 'simulated',
        message: 'Google Sign-In initiated',
        url: '#google-oauth-simulated',
      });
    }

    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const { data, error } = await supabaseAdmin.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${appUrl}/auth/callback`,
      },
    });

    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    return res.json({ success: true, url: data.url });
  } catch (err: any) {
    console.error('Error in handleGoogleAuth:', err);
    return res.status(500).json({ success: false, error: err.message || 'Google Auth failed' });
  }
}

// 8. GET /api/auth/session
export async function handleGetSession(req: AuthenticatedRequest, res: Response) {
  return res.json({
    success: true,
    user: req.user,
  });
}

// 9. PUT /api/auth/profile
export async function handleUpdateProfile(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    const { full_name, username, bio, country, role, avatar_url, social_links } = req.body;

    if (isServerSupabaseConfigured) {
      const { data, error } = await supabaseAdmin
        .from('profiles')
        .upsert({
          id: req.user.id,
          full_name,
          username,
          bio,
          country,
          role,
          avatar_url,
          social_links,
          updated_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) {
        return res.status(400).json({ success: false, error: error.message });
      }

      return res.json({ success: true, profile: data });
    } else {
      return res.json({
        success: true,
        source: 'simulated',
        profile: {
          id: req.user.id,
          full_name,
          username,
          bio,
          country,
          role,
          avatar_url,
          social_links,
          updated_at: new Date().toISOString(),
        },
      });
    }
  } catch (err: any) {
    console.error('Error in handleUpdateProfile:', err);
    return res.status(500).json({ success: false, error: err.message || 'Profile update failed' });
  }
}
