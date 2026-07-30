import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User,
  X,
  Camera,
  AtSign,
  Globe,
  Briefcase,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Youtube,
  Instagram,
  Twitter,
  Linkedin
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserProfile } from '../../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { profile, updateProfile, authError, authSuccess, clearMessages } = useAuth();

  const [formData, setFormData] = useState<Partial<UserProfile>>({
    full_name: '',
    username: '',
    bio: '',
    country: 'United States',
    role: 'creator',
    avatar_url: '',
    social_links: {
      youtube: '',
      instagram: '',
      twitter: '',
      linkedin: '',
      tiktok: '',
    },
  });

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        username: profile.username || '',
        bio: profile.bio || '',
        country: profile.country || 'United States',
        role: profile.role || 'creator',
        avatar_url: profile.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        social_links: {
          youtube: profile.social_links?.youtube || '',
          instagram: profile.social_links?.instagram || '',
          twitter: profile.social_links?.twitter || '',
          linkedin: profile.social_links?.linkedin || '',
          tiktok: profile.social_links?.tiktok || '',
        },
      });
    }
  }, [profile]);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name.startsWith('social_')) {
      const socialKey = name.replace('social_', '');
      setFormData((prev) => ({
        ...prev,
        social_links: {
          ...prev.social_links,
          [socialKey]: value,
        },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    clearMessages();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await updateProfile(formData);
    setSubmitting(false);
  };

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

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-2xl bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-2xl relative text-slate-100 my-8"
        >
          {/* Close button */}
          <button
            onClick={() => {
              clearMessages();
              onClose();
            }}
            className="absolute right-4 top-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Title */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-[#5B4CFF]/20 border border-[#5B4CFF]/30 flex items-center justify-center text-[#8B5CF6]">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold">User Profile & Identity</h2>
              <p className="text-xs text-slate-400">Manage your creator credentials and public StoryVerse bio</p>
            </div>
          </div>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          {authSuccess && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{authSuccess}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Avatar Preview & URL */}
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#0B1020] p-4 rounded-xl border border-slate-800">
              <div className="relative">
                <img
                  src={formData.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                  alt="Avatar"
                  className="h-16 w-16 rounded-2xl object-cover ring-2 ring-[#5B4CFF]"
                />
                <div className="absolute -bottom-1 -right-1 bg-[#5B4CFF] p-1 rounded-lg text-white">
                  <Camera className="h-3 w-3" />
                </div>
              </div>

              <div className="flex-1 w-full">
                <label className="block text-xs font-semibold text-slate-300 mb-1">Avatar Image URL</label>
                <input
                  type="url"
                  name="avatar_url"
                  value={formData.avatar_url}
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-[#111827] border border-slate-700 focus:border-[#5B4CFF] rounded-lg px-3 py-2 text-xs text-slate-200 outline-none"
                />
              </div>
            </div>

            {/* Name & Username */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    name="full_name"
                    required
                    value={formData.full_name}
                    onChange={handleInputChange}
                    className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Username</label>
                <div className="relative">
                  <AtSign className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    name="username"
                    required
                    value={formData.username}
                    onChange={handleInputChange}
                    className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Role & Country */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Role / Account Type</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 outline-none appearance-none capitalize"
                  >
                    <option value="creator">Creator</option>
                    <option value="business_owner">Business Owner</option>
                    <option value="agency">Agency</option>
                    <option value="student">Student</option>
                    <option value="brand">Brand</option>
                    <option value="agency_event">Event Organizer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Country</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 outline-none appearance-none"
                  >
                    {countries.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Creator Bio</label>
              <textarea
                name="bio"
                rows={3}
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Tell your audience and potential brand partners about your story..."
                className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl p-3 text-xs text-slate-100 outline-none resize-none"
              />
            </div>

            {/* Social Links */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">Social Channels</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <Youtube className="absolute left-3 top-2.5 h-4 w-4 text-red-500" />
                  <input
                    type="text"
                    name="social_youtube"
                    value={formData.social_links?.youtube || ''}
                    onChange={handleInputChange}
                    placeholder="YouTube channel URL / handle"
                    className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 outline-none"
                  />
                </div>
                <div className="relative">
                  <Instagram className="absolute left-3 top-2.5 h-4 w-4 text-pink-500" />
                  <input
                    type="text"
                    name="social_instagram"
                    value={formData.social_links?.instagram || ''}
                    onChange={handleInputChange}
                    placeholder="Instagram handle"
                    className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 outline-none"
                  />
                </div>
                <div className="relative">
                  <Twitter className="absolute left-3 top-2.5 h-4 w-4 text-sky-400" />
                  <input
                    type="text"
                    name="social_twitter"
                    value={formData.social_links?.twitter || ''}
                    onChange={handleInputChange}
                    placeholder="X / Twitter handle"
                    className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 outline-none"
                  />
                </div>
                <div className="relative">
                  <Linkedin className="absolute left-3 top-2.5 h-4 w-4 text-blue-500" />
                  <input
                    type="text"
                    name="social_linkedin"
                    value={formData.social_links?.linkedin || ''}
                    onChange={handleInputChange}
                    placeholder="LinkedIn profile URL"
                    className="w-full bg-[#0B1020] border border-slate-800 focus:border-[#5B4CFF] rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  clearMessages();
                  onClose();
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-2 bg-gradient-to-r from-[#5B4CFF] to-[#8B5CF6] hover:opacity-95 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-[#5B4CFF]/25 transition-all disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
