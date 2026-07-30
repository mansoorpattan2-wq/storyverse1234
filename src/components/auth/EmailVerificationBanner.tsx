import React, { useState } from 'react';
import { Mail, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const EmailVerificationBanner: React.FC = () => {
  const { user, emailVerificationPending, resendVerificationEmail, authSuccess } = useAuth();
  const [resending, setResending] = useState(false);

  if (!emailVerificationPending || !user) return null;

  const handleResend = async () => {
    setResending(true);
    await resendVerificationEmail();
    setResending(false);
  };

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/30 px-4 py-2.5 text-xs text-amber-200">
      <div className="max-w-[1800px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-amber-400 shrink-0" />
          <span>
            <strong>Please verify your email address.</strong> An email was sent to <code className="bg-black/30 px-1.5 py-0.5 rounded text-amber-100 font-mono">{user.email}</code>. Some features may be restricted until verified.
          </span>
        </div>

        <div className="flex items-center gap-3">
          {authSuccess ? (
            <span className="flex items-center gap-1 text-emerald-400 font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5" /> Sent!
            </span>
          ) : (
            <button
              onClick={handleResend}
              disabled={resending}
              className="flex items-center gap-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-3 py-1 rounded-lg border border-amber-500/40 font-bold transition-all disabled:opacity-50"
            >
              <RefreshCw className={`h-3 w-3 ${resending ? 'animate-spin' : ''}`} />
              <span>Resend Verification Email</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
