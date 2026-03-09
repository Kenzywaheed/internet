import { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { useLanguage } from '../../context/LanguageContext';

interface DashboardLayoutProps {
  children: ReactNode;
  activePage: string;
  onPageChange: (page: string) => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  showNotifications: boolean;
  onToggleNotifications: () => void;
}

export function DashboardLayout({
  children,
  activePage,
  onPageChange,
  sidebarCollapsed,
  onToggleSidebar,
  darkMode,
  onToggleDarkMode,
  showNotifications,
  onToggleNotifications
}: DashboardLayoutProps): React.ReactElement {
  const { isRTL } = useLanguage();

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'dark' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar
        onToggleSidebar={onToggleSidebar}
        darkMode={darkMode}
        onToggleDarkMode={onToggleDarkMode}
        showNotifications={showNotifications}
        onToggleNotifications={onToggleNotifications}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activePage={activePage}
          onPageChange={onPageChange}
          collapsed={sidebarCollapsed}
          onToggleCollapse={onToggleSidebar}
        />

        <main className="flex-1 overflow-y-auto scrollbar-custom flex flex-col bg-must-bg">
          <div className="flex-1 p-4 md:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
