import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { useUI } from '@/context/UIContext';
import { Icon } from '@/components/ui/icon';
import { faBars, faXmark } from '@/icons';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { isMobileSidebarOpen, setIsMobileSidebarOpen, isMobileViewport } = useUI();
  
  return (
    <div className="layout-container flex min-h-screen bg-background">
      {/* Mobile Hamburger Button */}
      {isMobileViewport && (
        <button
          type="button"
          className="mobile-hamburger-btn"
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          aria-label={isMobileSidebarOpen ? 'Close menu' : 'Open menu'}
        >
          <Icon icon={isMobileSidebarOpen ? faXmark : faBars} />
        </button>
      )}

      {/* Mobile Sidebar Overlay */}
      {isMobileViewport && isMobileSidebarOpen && (
        <div 
          className="mobile-sidebar-overlay"
          onClick={() => setIsMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar - conditionally rendered based on viewport */}
      <div className={`sidebar-wrapper ${isMobileViewport ? 'mobile' : ''} ${isMobileSidebarOpen ? 'open' : ''}`}>
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col">
        <TopNav />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
