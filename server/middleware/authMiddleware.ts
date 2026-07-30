import { Request, Response, NextFunction } from 'express';
import { supabaseAdmin, isServerSupabaseConfigured } from '../config/supabase';

export interface AuthenticatedRequest extends Request {
  user?: any;
  userToken?: string;
}

export async function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required. Authorization header missing or malformed.',
      });
    }

    const token = authHeader.split(' ')[1];
    req.userToken = token;

    if (!isServerSupabaseConfigured) {
      // In development mode without active Supabase credentials, allow mock decoded user
      req.user = {
        id: 'dev-user-123',
        email: 'creator@storyverse.ai',
        user_metadata: {
          full_name: 'Aarav Sharma',
          username: 'aarav_storyverse',
          role: 'creator',
        },
      };
      return next();
    }

    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({
        success: false,
        error: error?.message || 'Invalid or expired authentication session',
      });
    }

    req.user = user;
    next();
  } catch (err: any) {
    console.error('Error in authMiddleware:', err);
    return res.status(500).json({
      success: false,
      error: 'Internal server authentication error',
    });
  }
}
