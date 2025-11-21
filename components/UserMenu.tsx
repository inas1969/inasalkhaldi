import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { User, logout } from '../services/authService';

interface UserMenuProps {
  user: User;
  isRTL: boolean;
  onLogout: () => void;
}

export const UserMenu: React.FC<UserMenuProps> = ({ user, isRTL, onLogout }) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    onLogout();
    setIsOpen(false);
  };

  const storagePercentage = Math.min(100, (user.storageUsed / user.storageLimit) * 100);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center ${isRTL ? 'space-x-reverse' : ''} space-x-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300`}
      >
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <span className="text-sm font-bold">
            {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
          </span>
        </div>
        <span className="hidden sm:inline">{user.name}</span>
      </button>

      {isOpen && (
        <div className={`absolute top-full mt-2 ${isRTL ? 'left-0' : 'right-0'} w-80 bg-white rounded-2xl shadow-2xl border border-gray-200/50 backdrop-blur-lg z-50 animate-fade-in`}>
          {/* User Info */}
          <div className="p-6 border-b border-gray-200/50">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center text-white shadow-md">
                <span className="font-bold text-lg">
                  {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 truncate">{user.name}</h3>
                <p className="text-gray-500 text-xs truncate">{user.email}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    user.plan === 'pro' 
                      ? 'bg-gradient-to-r from-yellow-100 to-amber-100 text-amber-700 border border-amber-200' 
                      : user.plan === 'enterprise'
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {user.plan}
                  </span>
                </div>
              </div>
            </div>

            {/* Storage Progress */}
            <div className="mt-5">
              <div className="flex justify-between text-xs text-gray-500 mb-2 font-medium">
                <span>{t('storage')}</span>
                <span>{user.storageUsed.toFixed(1)}GB / {user.storageLimit}GB</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${
                    storagePercentage > 90 ? 'bg-red-500' : 
                    storagePercentage > 70 ? 'bg-yellow-500' : 'bg-gradient-to-r from-green-400 to-emerald-500'
                  }`}
                  style={{ width: `${storagePercentage}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="p-2 space-y-1">
            <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors flex items-center space-x-3 rtl:space-x-reverse text-gray-700 text-sm font-medium">
              <span>👤</span>
              <span>{t('profile')}</span>
            </button>
            
            <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors flex items-center space-x-3 rtl:space-x-reverse text-gray-700 text-sm font-medium">
              <span>⚙️</span>
              <span>{t('settings')}</span>
            </button>
            
            <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors flex items-center space-x-3 rtl:space-x-reverse text-gray-700 text-sm font-medium">
              <span>🔄</span>
              <span>{t('upgradePlan')}</span>
            </button>

            <div className="h-px bg-gray-100 my-1 mx-2"></div>

            <button 
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 transition-colors flex items-center space-x-3 rtl:space-x-reverse text-sm font-medium"
            >
              <span>🚪</span>
              <span>{t('logout')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};