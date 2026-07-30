import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { LoginPage } from './LoginPage';
import { RegisterPage } from './RegisterPage';
import { ForgotPasswordModal } from './ForgotPasswordModal';
import { ResetPasswordModal } from './ResetPasswordModal';
import { Sparkles, Loader2 } from 'lucide-react';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1020] flex flex-col items-center justify-center p-4 text-slate-100">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5B4CFF] via-[#8B5CF6] to-[#FFB800] p-[1px] shadow-2xl shadow-[#5B4CFF]/30 mb-4 animate-bounce">
          <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#0B1020]">
            <Sparkles className="h-8 w-8 text-[#FFB800]" />
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <Loader2 className="h-4 w-4 animate-spin text-[#8B5CF6]" />
          <span>Authenticating StoryVerse Session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        {authView === 'login' ? (
          <LoginPage
            onSwitchToRegister={() => setAuthView('register')}
            onOpenForgotPassword={() => setShowForgotPassword(true)}
          />
        ) : (
          <RegisterPage onSwitchToLogin={() => setAuthView('login')} />
        )}

        <ForgotPasswordModal
          isOpen={showForgotPassword}
          onClose={() => setShowForgotPassword(false)}
        />

        <ResetPasswordModal
          isOpen={showResetPassword}
          onClose={() => setShowResetPassword(false)}
        />
      </>
    );
  }

  return <>{children}</>;
};
