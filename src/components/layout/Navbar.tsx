import {
  Search,
  Bell,
  Menu,
  Moon,
  Sun,
  Globe,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useEffect, useRef } from 'react';

interface NavbarProps {
  onToggleSidebar: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  showNotifications: boolean;
  onToggleNotifications: () => void;
}

export function Navbar({
  onToggleSidebar,
  darkMode,
  onToggleDarkMode,
  showNotifications,
  onToggleNotifications,
}: NavbarProps): React.ReactElement {
  const { language, setLanguage } = useLanguage();
  const notificationRef = useRef<HTMLDivElement>(null);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  // Close notifications when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        onToggleNotifications();
      }
    };

    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications, onToggleNotifications]);

  return (
    <header className="h-16 bg-[#0D1B3E] text-white sticky top-0 z-50 flex items-center justify-between px-4 shadow-md">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors md:hidden"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 cursor-pointer">
          <div className="flex items-center justify-center">
            <img src="/assists/must_logo.png" alt="MISR UNIVERSITY Logo" className="h-10 w-auto object-contain" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-bold tracking-wide leading-tight">
              MISR UNIVERSITY
            </h1>
            <p className="text-[10px] text-gray-300 tracking-wider">
              FOR SCIENCE & TECHNOLOGY
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-1.5 text-xs font-semibold bg-white/10 rounded-full px-3 py-1.5 cursor-pointer hover:bg-white/20 transition-colors"
          aria-label={`Switch to ${language === 'en' ? 'Arabic' : 'English'}`}
        >
          <Globe className="w-3.5 h-3.5 text-teal-300" />
          <span className={`text-white transition-opacity ${language === 'en' ? 'opacity-100' : 'opacity-50'}`}>EN</span>
          <span className="text-gray-400 mx-0.5">|</span>
          <span className={`transition-opacity ${language === 'ar' ? 'opacity-100' : 'opacity-50'}`}>AR</span>
        </button>

        <button className="p-2 hover:bg-white/10 rounded-full transition-colors" aria-label="Search">
          <Search className="w-5 h-5" />
        </button>

        <button
          onClick={onToggleDarkMode}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {darkMode ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>

        <div ref={notificationRef} className="relative">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggleNotifications();
            }}
            className="p-2 hover:bg-white/10 rounded-full transition-colors relative" 
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#0D1B3E]"></span>
          </button>

          {showNotifications && (
            <div className="absolute top-14 right-0 w-80 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 z-50">
              <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-slate-800 dark:text-white">Notifications</h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                <div className="p-3 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer border-b border-slate-100 dark:border-slate-700">
                  <p className="text-sm font-medium text-slate-800 dark:text-white">New student request</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">A new student registration needs approval</p>
                  <p className="text-xs text-slate-400 mt-1">2 min ago</p>
                </div>
                <div className="p-3 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer border-b border-slate-100 dark:border-slate-700">
                  <p className="text-sm font-medium text-slate-800 dark:text-white">Document uploaded</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Ahmed Al-Fayed submitted their documents</p>
                  <p className="text-xs text-slate-400 mt-1">1 hour ago</p>
                </div>
                <div className="p-3 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer">
                  <p className="text-sm font-medium text-slate-800 dark:text-white">Schedule updated</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Engineering faculty schedule has been modified</p>
                  <p className="text-xs text-slate-400 mt-1">3 hours ago</p>
                </div>
              </div>
              <div className="p-2 border-t border-slate-200 dark:border-slate-700">
                <button className="w-full text-center text-sm text-must-navy hover:underline">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="w-9 h-9 rounded-full bg-must-green flex items-center justify-center text-sm font-bold border-2 border-white/20 cursor-pointer ml-1">
          AD
        </div>
      </div>
    </header>
  );
}

