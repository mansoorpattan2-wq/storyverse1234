import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Zap,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface LoginPageProps {
  onSwitchToRegister: () => void;
  onOpenForgotPassword: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onSwitchToRegister,
  onOpenForgotPassword,
}) => {
  const { login, loginAsDemo, loginWithGoogle, authError, authSuccess, clearMessages } = useAuth();

  const [email, setEmail] = useState('creator@storyverse.ai');
  const [password, setPassword] = useState('Password123!');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setSubmitting(true);
    await login(email, password, rememberMe);
    setSubmitting(false);
  };

  const handleGoogleLogin = async () => {
    clearMessages();
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      console.error('Google login error:', err);
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    clearMessages();
    setDemoLoading(true);
    try {
      await loginAsDemo('creator@storyverse.ai');
    } catch (err: any) {
      console.error('Demo login error:', err);
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0B1020] flex items-center justify-center p-4 relative overflow-hidden text-slate-100">
      {/* Background Glowing Orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#5B4CFF]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#8B5CF6]/20 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-[#111827]/90 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-2xl relative z-10 my-8"
      >
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-gradient-to-br from-[#5B4CFF] via-[#8B5CF6] to-[#FFB800] p-[1px] shadow-lg shadow-[#5B4CFF]/30 mb-3">
            <div className="h-full w-full bg-[#0B1020] rounded-[15px] flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-[#FFB800] animate-pulse" />
            </div>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            StoryVerse AI
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            Sign in to your Creator Account & AI Studio
          </p>
        </div>

        {/* Quick Demo Login Banner */}
        <div className="mb-5 p-3 rounded-xl bg-gradient-to-r from-[#5B4CFF]/15 to-[#8B5CF6]/15 border border-[#5B4CFF]/30 text-slate-200 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-[#FFB800] shrink-0" />
            <div>
              <span className="font-bold text-white">Instant Demo Mode</span>
              <p className="text-[10px] text-slate-400">Pre-seeded test account ready</p>
            </div>
          </div>
          <button
            onClick={handleDemoLogin}
            disabled={demoLoading}
            type="button"
            className="flex items-center gap-1.5 bg-[#5B4CFF] hover:bg-[#4C3CE0] text-white font-bold py-1.5 px-3 rounded-lg text-xs transition-all shadow-md shadow-[#5B4CFF]/20 active:scale-95 disabled:opacity-50"
          >
            {demoLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <UserCheck className="h-3.5 w-3.5" />
            )}
            <span>Demo Access</span>
          </button>
        </div>

        {/* Feedback Toasts */}
        {authError && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-start gap-2.5 animate-in fade-in">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <div className="flex-1 font-medium leading-relaxed">{authError}</div>
          </div>
        )}

        {authSuccess && (
          <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-start gap-2.5 animate-in fade-in">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <div className="flex-1 font-medium leading-relaxed">{authSuccess}</div>
          </div>
        )}

        {/* Google Social Login */}
        <button
          onClick={handleGoogleLogin}
          disabled={googleLoading || submitting || demoLoading}
          type="button"
          className="w-full flex items-center justify-center gap-3 bg-[#1F2937] hover:bg-slate-800 disabled:opacity-50 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-200 hover:text-white transition-all shadow-sm mb-5 group"
        >
          {googleLoading ? (
            <Loader2 className="h-4 w-4 animate-spin text-[#8B5CF6]" />
          ) : (
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.2 9 5 12 5z"
              />
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
              />
              <path
                fill="#FBBC05"
                d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
              />
              <path
                fill="#34A853"
                d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.2-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
              />
            </svg>
          )}
          <span>{googleLoading ? 'Connecting Google Account...' : 'Continue with Google'}</span>
        </button>

        <div className="relative flex items-center justify-center mb-5">
          <div className="border-t border-slate-800 w-full" />
          <span className="bg-[#111827] px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase relative z-10">
            or continue with email
          </span>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearMessages();
                }}
                placeholder="creator@storyverse.ai"
                className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] focus:ring-1 focus:ring-[#5B4CFF] rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 transition-all outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-medium text-slate-300">Password</label>
              <button
                type="button"
                onClick={onOpenForgotPassword}
                className="text-xs font-semibold text-[#8B5CF6] hover:text-[#5B4CFF] transition-colors"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearMessages();
                }}
                placeholder="••••••••••••"
                className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] focus:ring-1 focus:ring-[#5B4CFF] rounded-xl pl-10 pr-10 py-2.5 text-xs text-slate-100 placeholder-slate-500 transition-all outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-300 transition-colors"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-0.5">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-slate-800 bg-[#0B1020] text-[#5B4CFF] focus:ring-0 focus:ring-offset-0 h-4 w-4"
              />
              <span className="text-xs text-slate-300">Remember Me</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting || googleLoading || demoLoading}
            className="w-full mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-[#5B4CFF] to-[#8B5CF6] hover:opacity-95 active:scale-[0.98] text-white font-bold text-xs py-2.5 rounded-xl shadow-lg shadow-[#5B4CFF]/25 transition-all disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-400 border-t border-slate-800/80 pt-4">
          Don't have an account yet?{' '}
          <button
            onClick={onSwitchToRegister}
            className="font-bold text-[#8B5CF6] hover:text-[#5B4CFF] transition-colors underline underline-offset-2"
          >
            Create Free Account
          </button>
        </div>
      </motion.div>
    </div>
  );
};
