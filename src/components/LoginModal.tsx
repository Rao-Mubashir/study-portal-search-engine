import React, { useState } from 'react';
import { UserAccount } from '../types';
import { CrestLogo } from './CrestLogo';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  X,
  Building2,
  Shield,
  UserCheck,
} from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserAccount) => void;
  users: UserAccount[];
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  users,
}) => {
  if (!isOpen) return null;

  const [email, setEmail] = useState('musadixsolution@gmail.com');
  const [password, setPassword] = useState('SWCAdmin@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!matchedUser) {
      setErrorMessage('Account not found in the counselor database.');
      return;
    }

    if (matchedUser.status === 'Inactive') {
      setErrorMessage('This account is currently marked Inactive. Please contact Admin.');
      return;
    }

    onLoginSuccess(matchedUser);
    onClose();
  };

  const handleQuickFill = (targetEmail: string, pass = 'SWCPortal@2026') => {
    setEmail(targetEmail);
    setPassword(pass);
    setErrorMessage('');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden text-xs text-[#241512]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon with Crest Logo */}
        <div className="bg-gradient-to-r from-[#4A140F] via-[#7A2820] to-[#A8382C] p-6 text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-white/70 hover:text-white rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="bg-white/95 rounded-2xl p-3 inline-block shadow-lg mx-auto mb-2 text-stone-900">
            <CrestLogo size="md" variant="full" showSubtitle={false} />
          </div>

          <h2 className="text-xl font-display font-bold">Portal Authentication</h2>
          <p className="text-xs text-stone-200 mt-0.5">
            Internal Course Search & Franchise Network System
          </p>
        </div>

        {/* Quick Demo Pre-fill Selector */}
        <div className="p-4 bg-[#FDF9F6] border-b border-stone-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
              ⚡ Select Account Archetype to Sign In:
            </span>
            <span className="text-[9px] text-[#A8382C] font-semibold bg-amber-100/60 px-2 py-0.5 rounded-full border border-amber-200">
              Strict RBAC Enforced
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            <button
              type="button"
              onClick={() => handleQuickFill('musadixsolution@gmail.com', 'SWCAdmin@2026')}
              className={`p-2 rounded-xl border text-left transition-all ${
                email === 'musadixsolution@gmail.com'
                  ? 'bg-[#A8382C] text-white border-[#A8382C] shadow-xs ring-2 ring-[#C9A227]'
                  : 'bg-white text-stone-800 border-stone-200 hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Shield className="w-3.5 h-3.5 text-[#C9A227] flex-shrink-0" />
                <strong className="block font-bold text-[11px] truncate">Super Admin</strong>
              </div>
              <p className="text-[9px] opacity-80 truncate">musadixsolution</p>
              <span className={`text-[8px] font-bold block mt-1 px-1 py-0.2 rounded ${
                email === 'musadixsolution@gmail.com' ? 'bg-black/20 text-[#C9A227]' : 'bg-rose-50 text-[#701C18]'
              }`}>
                All Accounts Access
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('staff@studyworld.pk', 'SWCPortal@2026')}
              className={`p-2 rounded-xl border text-left transition-all ${
                email === 'staff@studyworld.pk'
                  ? 'bg-[#7A2820] text-white border-[#7A2820] shadow-xs ring-2 ring-[#C9A227]'
                  : 'bg-white text-stone-800 border-stone-200 hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <UserCheck className="w-3.5 h-3.5 text-[#C9A227] flex-shrink-0" />
                <strong className="block font-bold text-[11px] truncate">Office Staff</strong>
              </div>
              <p className="text-[9px] opacity-80 truncate">Ayesha Khan</p>
              <span className={`text-[8px] font-bold block mt-1 px-1 py-0.2 rounded ${
                email === 'staff@studyworld.pk' ? 'bg-black/20 text-stone-200' : 'bg-stone-100 text-stone-700'
              }`}>
                Own Account Only
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('salman.owner@studyworldfranchise.pk', 'SWCPortal@2026')}
              className={`p-2 rounded-xl border text-left transition-all ${
                email === 'salman.owner@studyworldfranchise.pk'
                  ? 'bg-[#88221D] text-white border-[#88221D] shadow-xs ring-2 ring-[#C9A227]'
                  : 'bg-white text-stone-800 border-stone-200 hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Building2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <strong className="block font-bold text-[11px] truncate">Franchise Admin</strong>
              </div>
              <p className="text-[9px] opacity-80 truncate">Gulberg Lahore</p>
              <span className={`text-[8px] font-bold block mt-1 px-1 py-0.2 rounded ${
                email === 'salman.owner@studyworldfranchise.pk' ? 'bg-black/20 text-amber-200' : 'bg-amber-50 text-amber-900'
              }`}>
                Branch & Staff Scope
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('mahnoor.counselor@studyworldfranchise.pk', 'SWCPortal@2026')}
              className={`p-2 rounded-xl border text-left transition-all ${
                email === 'mahnoor.counselor@studyworldfranchise.pk'
                  ? 'bg-amber-900 text-white border-amber-900 shadow-xs ring-2 ring-[#C9A227]'
                  : 'bg-white text-stone-800 border-stone-200 hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <UserCheck className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <strong className="block font-bold text-[11px] truncate">Franchise Staff</strong>
              </div>
              <p className="text-[9px] opacity-80 truncate">Mahnoor Tariq</p>
              <span className={`text-[8px] font-bold block mt-1 px-1 py-0.2 rounded ${
                email === 'mahnoor.counselor@studyworldfranchise.pk' ? 'bg-black/20 text-amber-200' : 'bg-sky-50 text-sky-900'
              }`}>
                Own Account Only
              </span>
            </button>
          </div>

          <p className="text-[10px] text-stone-500 italic text-center pt-1">
            * Super Admin can see, use, and manage all accounts across the entire portal. All other users can see, use, and manage their own account and assigned data only.
          </p>
        </div>

        {/* Form Body */}
        {!forgotMode ? (
          <form onSubmit={handleLogin} className="p-6 space-y-4">
            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="space-y-1">
              <label className="font-bold text-stone-700">Account Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@studyworld.pk or franchise@..."
                  className="w-full pl-9 pr-3 py-2.5 border border-stone-300 rounded-xl bg-white font-medium focus:outline-none focus:border-[#A8382C]"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="font-bold text-stone-700">Password</label>
                <button
                  type="button"
                  onClick={() => setForgotMode(true)}
                  className="text-[11px] text-[#A8382C] hover:underline font-semibold"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-2.5 border border-stone-300 rounded-xl bg-white font-medium focus:outline-none focus:border-[#A8382C]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#A8382C] hover:bg-[#7A2820] text-white font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors mt-2"
            >
              <span>Sign In to Portal</span>
              <ArrowRight className="w-4 h-4 text-[#C9A227]" />
            </button>
          </form>
        ) : (
          <div className="p-6 space-y-4">
            <h3 className="font-display font-bold text-base text-[#7A2820]">
              Reset Counselor Credentials
            </h3>
            <p className="text-xs text-stone-500">
              Enter your registered SWC institutional email to receive temporary verification link.
            </p>

            {forgotSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl space-y-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <p className="font-bold">Password Reset Instructions Sent</p>
                <p className="text-[11px] text-stone-600">
                  Please check your inbox or contact the central SWC IT Admin desk.
                </p>
                <button
                  onClick={() => {
                    setForgotMode(false);
                    setForgotSuccess(false);
                  }}
                  className="mt-2 text-xs font-bold text-[#A8382C] underline"
                >
                  Return to Login Screen
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="font-semibold text-stone-700">Official Email</label>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="counselor@studyworld.pk"
                    className="w-full px-3 py-2 border border-stone-300 rounded-xl"
                    required
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setForgotMode(false)}
                    className="text-stone-600 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#A8382C] text-white font-bold rounded-xl shadow-xs"
                  >
                    Send Recovery Email
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
