import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// Insight type for chat panel
export interface InsightForChat {
  id: string;
  title: string;
  description: string;
  type: 'positive' | 'negative';
}

interface UIContextType {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  isMobileSidebarOpen: boolean;
  setIsMobileSidebarOpen: (open: boolean) => void;
  isMobileViewport: boolean;
  // Insight chat panel
  insightChatOpen: InsightForChat | null;
  openInsightChat: (insight: InsightForChat) => void;
  closeInsightChat: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [insightChatOpen, setInsightChatOpen] = useState<InsightForChat | null>(null);

  const openInsightChat = (insight: InsightForChat) => {
    setInsightChatOpen(insight);
  };

  const closeInsightChat = () => {
    setInsightChatOpen(null);
  };

  // Track viewport size for responsive behavior
  useEffect(() => {
    const checkViewport = () => {
      setIsMobileViewport(window.innerWidth < 1100);
    };

    // Initial check
    checkViewport();

    // Listen for resize
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Close mobile sidebar when viewport becomes desktop
  useEffect(() => {
    if (!isMobileViewport) {
      setIsMobileSidebarOpen(false);
    }
  }, [isMobileViewport]);

  return (
    <UIContext.Provider value={{ 
      isModalOpen, 
      setIsModalOpen, 
      isMobileSidebarOpen, 
      setIsMobileSidebarOpen,
      isMobileViewport,
      insightChatOpen,
      openInsightChat,
      closeInsightChat,
    }}>
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (context === undefined) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
}
