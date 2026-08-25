import React, { useState } from 'react';
import { UserAccount } from '../types';
import { CrestLogo } from './CrestLogo';
import {
  Search,
  Bell,
  ShieldCheck,
  User,
  LogOut,
  ChevronDown,
  Sparkles,
  Menu,
  CheckCircle,
  Settings,
  Image as ImageIcon,
} from 'lucide-react';

interface HeaderProps {
  currentUser: UserAccount;
  onSwitchUser: (role: 'Admin' | 'Office Staff') => void;
  onNavigate: (screen: string) => void;
  onOpenLoginModal: () => void;
  onToggleSidebar?: () => void;
  onGlobalSearch?: (term: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  onSwitchUser,
  onNavigate,
  onOpenLoginModal,
  onToggleSidebar,
  onGlobalSearch,
}) => {
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onGlobalSearch?.(searchTerm);
      onNavigate('search_courses');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-stone-200 shadow-xs h-16 flex items-center justify-between px-4 sm:px-6">
      {/* Left: Mobile Menu + Crest Logo */}
      <div className="flex items-center gap-4">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="p-2 text-stone-600 hover:text-stone-900 lg:hidden rounded-lg hover:bg-stone-100"
            title="Toggle Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div
          onClick={() => onNavigate('dashboard')}
          className="cursor-pointer hover:opacity-90 transition-opacity"
        >
          <CrestLogo size="md" />
        </div>
      </div>

      {/* Center: Quick Course & University Search Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="hidden md:flex items-center flex-1 max-w-md mx-6 relative"
      >
        <Search className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search course title, university, country, or IELTS requirement..."
          className="w-full pl-9 pr-4 py-2 text-xs rounded-full bg-[#FBF6F1] border border-stone-200 focus:outline-none focus:border-[#A8382C] focus:bg-white transition-all text-stone-900 placeholder:text-stone-400"
        />
      </form>

      {/* Right: Quick Demo Account Switcher + User Profile Menu */}
      <div className="flex items-center gap-3">
        {/* Role Badge / Admin Quick Switcher */}
        {currentUser.role === 'Admin' ? (
          <div className="hidden sm:flex items-center p-1 bg-[#FBF6F1] border border-stone-200 rounded-lg text-xs">
            <span className="text-[10px] text-stone-500 font-semibold px-2 uppercase tracking-wider">
              Admin View:
            </span>
            <button
              onClick={() => onSwitchUser('Admin')}
              className={`px-2.5 py-1 rounded font-bold text-xs transition-all ${
                currentUser.role === 'Admin'
                  ? 'bg-[#A8382C] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Master Admin
            </button>
            <button
              onClick={() => onSwitchUser('Office Staff')}
              className="px-2.5 py-1 rounded font-bold text-xs text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-all"
              title="Test Staff View"
            >
              Test Staff View
            </button>
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF6F2] border border-[#EBE0D5] rounded-lg text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-bold text-[#7A2820]">
              {currentUser.role}
            </span>
            {currentUser.branch_code && (
              <span className="text-[10px] font-mono bg-amber-100/70 text-amber-900 px-1 py-0.2 rounded">
                {currentUser.branch_code}
              </span>
            )}
          </div>
        )}

        {/* Google Workspace Hub Quick Link */}
        <button
          id="header-btn-workspace"
          onClick={() => onNavigate('workspace_hub')}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors shadow-xs"
          title="Open Google Workspace Hub"
        >
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Google Workspace</span>
        </button>

        {/* Eligibility Checker Quick Link */}
        <button
          onClick={() => onNavigate('eligibility_checker')}
          className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#7A2820] bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors shadow-xs"
        >
          <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
          <span>Eligibility Checker</span>
        </button>

        {/* User Profile Pill & Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="flex items-center gap-2.5 p-1.5 pl-2 rounded-xl hover:bg-stone-100 transition-colors border border-stone-200"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#7A2820] to-[#A8382C] text-white font-bold flex items-center justify-center text-xs shadow-xs">
              {currentUser.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()
                .slice(0, 2)}
            </div>

            <div className="text-left hidden lg:block pr-1">
              <p className="text-xs font-bold text-stone-900 leading-tight">
                {currentUser.name}
              </p>
              <span
                className={`text-[10px] font-semibold px-1.5 py-0.2 rounded-full inline-block ${
                  currentUser.role === 'Admin'
                    ? 'bg-rose-100 text-[#A8382C]'
                    : 'bg-stone-200 text-stone-700'
                }`}
              >
                {currentUser.role}
              </span>
            </div>

            <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
          </button>

          {showUserDropdown && (
            <div
              className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-stone-200 p-2 z-50 animate-fade-in text-xs"
              onClick={() => setShowUserDropdown(false)}
            >
              <div className="p-3 bg-[#FBF6F1] rounded-lg mb-2 border border-stone-200">
                <p className="font-bold text-stone-900">{currentUser.name}</p>
                <p className="text-stone-500 text-[11px] truncate">{currentUser.email}</p>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-200 text-[11px]">
                  <span className="text-stone-500">Department:</span>
                  <span className="font-semibold text-stone-800 text-right truncate max-w-[120px]">
                    {currentUser.department}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1 text-[11px]">
                  <span className="text-stone-500">Export Allowed:</span>
                  <span
                    className={`font-semibold ${
                      currentUser.export_permission ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {currentUser.export_permission ? 'Enabled' : 'Restricted'}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                {(currentUser.role === 'Admin' || currentUser.role === 'Super Admin') && (
                  <button
                    onClick={() => {
                      setShowUserDropdown(false);
                      onNavigate('settings');
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg bg-[#FAF6F2] hover:bg-[#F4ECE4] flex items-center gap-2 text-[#7A2820] font-bold text-xs"
                  >
                    <ImageIcon className="w-4 h-4 text-[#8E2F26]" />
                    Upload & Manage Brand Logo
                  </button>
                )}

                <button
                  onClick={() => {
                    setShowUserDropdown(false);
                    onNavigate('settings');
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-stone-100 flex items-center gap-2 text-stone-700"
                >
                  <Settings className="w-4 h-4 text-stone-400" />
                  Account Settings
                </button>

                <button
                  onClick={() => onOpenLoginModal()}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-stone-100 flex items-center gap-2 text-stone-700"
                >
                  <User className="w-4 h-4 text-stone-400" />
                  Switch / Authenticate Account
                </button>

                <div className="border-t border-stone-100 my-1" />

                <button
                  onClick={() => onOpenLoginModal()}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-rose-50 text-rose-700 font-semibold flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4 text-rose-500" />
                  Logout Session
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
