import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Lock,
  Mail,
  User,
  AtSign,
  Globe,
  Briefcase,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Loader2,
  GraduationCap,
  Building2,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface RegisterPageProps {
  onSwitchToLogin: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onSwitchToLogin }) => {
  const { signup, loginWithGoogle, authError, authSuccess, clearMessages } = useAuth();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    country: 'United States',
    role: 'creator' as 'creator' | 'business_owner' | 'agency' | 'student',
  });

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const countries = [
    'United States',
    'United Kingdom',
    'India',
    'Canada',
    'Australia',
    'Germany',
    'France',
    'Japan',
    'Singapore',
    'Brazil',
    'United Arab Emirates',
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setValidationError(null);
    clearMessages();
  };

  const handleGoogleLogin = async () => {
    clearMessages();
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      console.error('Google OAuth error:', err);
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Frontend Validations
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setValidationError('First name and last name are required');
      return;
    }
    if (!formData.username.trim() || formData.username.trim().length < 3) {
      setValidationError('Username must be at least 3 characters long');
      return;
    }
    if (formData.password.length < 8) {
      setValidationError('Password must be at least 8 characters long');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setValidationError('Passwords do not match');
      return;
    }
    if (!termsAccepted || !privacyAccepted) {
      setValidationError('You must accept both Terms & Conditions and Privacy Policy');
      return;
    }

    setSubmitting(true);
    await signup(formData);
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen w-full bg-[#0B1020] flex items-center justify-center p-4 py-12 relative overflow-hidden text-slate-100">
      {/* Background Glowing Orbs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#5B4CFF]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#8B5CF6]/20 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-2xl bg-[#111827]/90 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-2xl relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-gradient-to-br from-[#5B4CFF] via-[#8B5CF6] to-[#FFB800] p-[1px] shadow-lg shadow-[#5B4CFF]/30 mb-3">
            <div className="h-full w-full bg-[#0B1020] rounded-[15px] flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-[#FFB800] animate-pulse" />
            </div>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Join StoryVerse AI
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            Build, scale, and monetize your content with the #1 AI Creator OS
          </p>
        </div>

        {(validationError || authError) && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-start gap-2.5 animate-in fade-in">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <div className="flex-1">{validationError || authError}</div>
          </div>
        )}

        {authSuccess && (
          <div className="mb-5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-start gap-3 animate-in fade-in">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-sm mb-1">Registration Complete!</div>
              <div>{authSuccess}</div>
            </div>
          </div>
        )}

        {/* Google OAuth Quick Register */}
        <button
          onClick={handleGoogleLogin}
          disabled={googleLoading || submitting}
          type="button"
          className="w-full flex items-center justify-center gap-3 bg-[#1F2937] hover:bg-slate-800 disabled:opacity-50 border border-slate-700/80 rounded-xl px-4 py-3 text-xs font-semibold text-slate-200 hover:text-white transition-all shadow-sm mb-6"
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
          <span>{googleLoading ? 'Connecting Google OAuth...' : 'Sign up with Google'}</span>
        </button>

        <div className="relative flex items-center justify-center mb-6">
          <div className="border-t border-slate-800 w-full" />
          <span className="bg-[#111827] px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase relative z-10">
            or fill details below
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role Cards */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Select Your Primary Workspace Role
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'creator', label: 'Creator', icon: UserCheck, desc: 'YouTubers & Influencers' },
                { id: 'business_owner', label: 'Business Owner', icon: Building2, desc: 'Brands & E-commerce' },
                { id: 'agency', label: 'Agency', icon: Briefcase, desc: 'Talent & Ad Agencies' },
                { id: 'student', label: 'Student', icon: GraduationCap, desc: 'Learners & Aspiring' },
              ].map((r) => {
                const Icon = r.icon;
                const isSelected = formData.role === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, role: r.id as any }))}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all text-center ${
                      isSelected
                        ? 'border-[#5B4CFF] bg-[#5B4CFF]/15 text-white shadow-md shadow-[#5B4CFF]/20'
                        : 'border-slate-800 bg-[#0B1020] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`h-5 w-5 mb-1 ${isSelected ? 'text-[#FFB800]' : 'text-slate-400'}`} />
                    <span className="text-xs font-bold leading-none">{r.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* First & Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">First Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Aarav"
                  className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-100 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Last Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Sharma"
                  className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-100 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Username & Country */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Username</label>
              <div className="relative">
                <AtSign className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  name="username"
                  required
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="aarav_storyverse"
                  className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-100 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Country</label>
              <div className="relative">
                <Globe className="absolute left-3.5 top-3 h-4 w-4 text-slate-400 pointer-events-none" />
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-100 outline-none appearance-none"
                >
                  {countries.map((c) => (
                    <option key={c} value={c} className="bg-[#111827] text-white">
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Work or Personal Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="creator@storyverse.ai"
                className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-100 outline-none"
              />
            </div>
          </div>

          {/* Passwords */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Min 8 chars, 1 uppercase"
                  className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-10 pr-10 py-2.5 text-xs text-slate-100 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  required
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Repeat password"
                  className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-10 pr-3 py-2.5 text-xs text-slate-100 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Checkboxes */}
          <div className="space-y-2 pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-0.5 rounded border-slate-800 bg-[#0B1020] text-[#5B4CFF] h-4 w-4"
              />
              <span className="text-xs text-slate-300">
                I agree to the <a href="#terms" className="text-[#8B5CF6] hover:underline">Terms & Conditions</a> of StoryVerse AI platform.
              </span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={privacyAccepted}
                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                className="mt-0.5 rounded border-slate-800 bg-[#0B1020] text-[#5B4CFF] h-4 w-4"
              />
              <span className="text-xs text-slate-300">
                I consent to the <a href="#privacy" className="text-[#8B5CF6] hover:underline">Privacy Policy</a> and automated email updates.
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-3 flex items-center justify-center gap-2 bg-gradient-to-r from-[#5B4CFF] to-[#8B5CF6] hover:opacity-95 text-white font-bold text-xs py-3 rounded-xl shadow-lg shadow-[#5B4CFF]/25 transition-all disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <span>Create Free Account</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-400 border-t border-slate-800/80 pt-4">
          Already have an account?{' '}
          <button
            onClick={onSwitchToLogin}
            className="font-bold text-[#8B5CF6] hover:text-[#5B4CFF] transition-colors underline underline-offset-2"
          >
            Sign In Instead
          </button>
        </div>
      </motion.div>
    </div>
  );
};
