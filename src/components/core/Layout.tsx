import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { ActionToolbar } from './ActionToolbar';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  // Hide global toolbar on transactions page (it renders its own with bulk actions)
  const showGlobalToolbar = location.pathname !== '/transactions';
  
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <main className="flex-1">{children}</main>
      </div>
      {showGlobalToolbar && <ActionToolbar />}
    </div>
  );
}
