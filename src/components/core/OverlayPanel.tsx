import { useState, useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/ui/icon';
import { DSButton } from '@/components/ui/ds-button';
import { faXmark, faUpRightAndDownLeftFromCenter, faDownLeftAndUpRightToCenter } from '@/icons';

// ============================================================================
// Types
// ============================================================================

export interface OverlayPanelProps {
  /** Whether the panel is open */
  isOpen: boolean;
  /** Callback when the panel should close */
  onClose: () => void;
  /** Panel title to display in header */
  title: string;
  /** Panel content */
  children: ReactNode;
  /** Optional custom header actions (will appear before expand and close buttons) */
  headerActions?: ReactNode;
  /** Optional footer content (e.g., chat input) */
  footer?: ReactNode;
  /** Additional className for the panel container */
  className?: string;
  /** Default width in pixels (default: 400) */
  defaultWidth?: number;
}

// ============================================================================
// OverlayPanel Component
// ============================================================================

/**
 * Unified overlay panel with responsive behavior:
 * - Large screens (≥ 1440px): Acts as resizable sidebar, pushing content
 * - Small screens (< 1440px): Acts as floating overlay
 * 
 * Features:
 * - Resizable on large screens
 * - Fullscreen toggle
 * - Slide in/out animations
 * - Escape key to close
 * - Content pushing on large screens
 */
export function OverlayPanel({
  isOpen,
  onClose,
  title,
  children,
  headerActions,
  footer,
  className,
  defaultWidth = 400,
}: OverlayPanelProps) {
  // Panel state
  const [isPanelFullScreen, setIsPanelFullScreen] = useState(false);
  const [isPanelExiting, setIsPanelExiting] = useState(false);
  const [isInitialPanelOpen, setIsInitialPanelOpen] = useState(false);
  
  // Panel resize state
  const [panelWidth, setPanelWidth] = useState(defaultWidth);
  const [isResizing, setIsResizing] = useState(false);
  const [isToggleAnimating, setIsToggleAnimating] = useState(false);
  const [actualSidebarWidth, setActualSidebarWidth] = useState(231);
  const resizeStartX = useRef(0);
  const resizeStartWidth = useRef(defaultWidth);
  
  // Track window width for responsive behavior
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const LARGE_SCREEN_BREAKPOINT = 1440; // 14in MacBook Pro
  const isLargeScreen = windowWidth >= LARGE_SCREEN_BREAKPOINT;

  // Get actual sidebar width from DOM and track window width
  useEffect(() => {
    const updateSidebarWidth = () => {
      const sidebar = document.querySelector('.ds-sidebar');
      if (sidebar) {
        const width = sidebar.getBoundingClientRect().width;
        setActualSidebarWidth(width);
      }
    };
    
    const updateWindowWidth = () => {
      setWindowWidth(window.innerWidth);
    };

    updateSidebarWidth();
    updateWindowWidth();
    
    window.addEventListener('resize', updateSidebarWidth);
    window.addEventListener('resize', updateWindowWidth);
    
    return () => {
      window.removeEventListener('resize', updateSidebarWidth);
      window.removeEventListener('resize', updateWindowWidth);
    };
  }, []);

  // Handle Escape key to close panel
  useEffect(() => {
    if (!isOpen) return;

    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClosePanel();
      }
    };

    window.addEventListener('keydown', handleEscapeKey);
    return () => {
      window.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen]);

  // Apply body classes for layout adjustment
  useEffect(() => {
    if (isOpen && isPanelFullScreen) {
      document.body.classList.add('ds-panel-open');
    } else {
      document.body.classList.remove('ds-panel-open');
    }
    
    // Add class for large screen panel mode (panel pushes content)
    if (isOpen && isLargeScreen && !isPanelFullScreen) {
      document.body.classList.add('ds-panel-open-side');
      document.body.style.setProperty('--chat-panel-width', `${panelWidth}px`);
    } else {
      document.body.classList.remove('ds-panel-open-side');
      document.body.style.removeProperty('--chat-panel-width');
    }
    
    return () => {
      document.body.classList.remove('ds-panel-open');
      document.body.classList.remove('ds-panel-open-side');
      document.body.style.removeProperty('--chat-panel-width');
    };
  }, [isOpen, isPanelFullScreen, isLargeScreen, panelWidth]);

  // Show initial open animation
  useEffect(() => {
    if (isOpen) {
      setIsInitialPanelOpen(true);
      // Clear initial open state after animation completes
      setTimeout(() => setIsInitialPanelOpen(false), 350);
    }
  }, [isOpen]);

  // Handle panel resize
  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    resizeStartX.current = e.clientX;
    resizeStartWidth.current = panelWidth;
    document.body.classList.add('ds-panel-resizing');
  };
  
  // Update panel width CSS variable during resize
  useEffect(() => {
    if (isResizing && isLargeScreen && !isPanelFullScreen) {
      document.body.style.setProperty('--chat-panel-width', `${panelWidth}px`);
    }
  }, [panelWidth, isResizing, isLargeScreen, isPanelFullScreen]);

  // Handle mouse move and up for resizing
  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      const viewportWidth = window.innerWidth;
      
      // Calculate new width based on drag (dragging left increases width)
      const deltaX = resizeStartX.current - e.clientX;
      let newWidth = resizeStartWidth.current + deltaX;
      
      // Clamp minimum width to 300px
      newWidth = Math.max(300, newWidth);
      
      // Calculate maximum width (full screen width)
      const maxWidth = viewportWidth - actualSidebarWidth;
      
      // Cap at max width but don't snap to full screen during drag
      newWidth = Math.min(newWidth, maxWidth);
      
      // Keep it in panel mode during drag
      setIsPanelFullScreen(false);
      setPanelWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      document.body.classList.remove('ds-panel-resizing');
      
      // Check if we should snap to full screen on release
      const viewportWidth = window.innerWidth;
      const fullScreenThreshold = viewportWidth * 0.6;
      
      // If dragged close to full screen (within 60% threshold), snap to full screen
      if (panelWidth >= fullScreenThreshold) {
        setIsToggleAnimating(true);
        setIsPanelFullScreen(true);
        setTimeout(() => setIsToggleAnimating(false), 400);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.classList.remove('ds-panel-resizing');
    };
  }, [isResizing, panelWidth, actualSidebarWidth]);

  // Close panel and reset state
  const handleClosePanel = () => {
    setIsPanelExiting(true);
    setTimeout(() => {
      onClose();
      setIsPanelFullScreen(false);
      setPanelWidth(defaultWidth);
      setIsPanelExiting(false);
      setIsInitialPanelOpen(false);
    }, 300);
  };

  // Toggle fullscreen
  const handleToggleFullscreen = () => {
    setIsToggleAnimating(true);
    setIsPanelFullScreen(!isPanelFullScreen);
    // When collapsing from full screen, reset to default width
    if (isPanelFullScreen) {
      setPanelWidth(defaultWidth);
    }
    setTimeout(() => setIsToggleAnimating(false), 300);
  };

  // Don't render if not open and not exiting
  if (!isOpen && !isPanelExiting) {
    return null;
  }

  return (
    <div 
      className={cn(
        'ds-chat-panel-overlay',
        // Large screen modes - use same class for both panel and fullscreen
        isLargeScreen && 'ds-chat-panel-as-sidebar',
        // Small screen overlay mode (not full screen)
        !isLargeScreen && !isPanelFullScreen && 'ds-chat-panel-overlay-panel',
        // Add initial-open only on first open for slide-in animation
        isInitialPanelOpen && 'initial-open',
        // States
        isToggleAnimating && 'toggle-animating',
        isResizing && 'resizing',
        isPanelExiting && 'exiting',
        className
      )}
      style={{ 
        width: isPanelFullScreen 
          ? `calc(100vw - ${actualSidebarWidth}px)` 
          : panelWidth,
        right: isPanelFullScreen || isLargeScreen 
          ? 0 
          : 16,
        left: 'auto'
      }}
    >
      {/* Resize Handle - only visible when not full screen */}
      {!isPanelFullScreen && (
        <div 
          className={cn('ds-chat-panel-resize-handle', isResizing && 'active')}
          onMouseDown={handleResizeStart}
        />
      )}
      <div className={cn('ds-chat-panel', !isPanelFullScreen && 'ds-chat-panel-side')}>
        <div className="ds-chat-panel-header">
          <button className="ds-chat-panel-back-btn" onClick={handleClosePanel}>
            <span className="text-body-demi" style={{ color: 'var(--ds-text-default)' }}>{title}</span>
          </button>
          <div className="flex items-center gap-2">
            {/* Custom header actions */}
            {headerActions}
            
            {/* Expand/Collapse button */}
            <DSButton 
              variant="tertiary" 
              size="small" 
              iconOnly 
              aria-label={isPanelFullScreen ? "Minimize to panel" : "Expand to full screen"}
              onClick={handleToggleFullscreen}
            >
              <Icon 
                icon={isPanelFullScreen ? faDownLeftAndUpRightToCenter : faUpRightAndDownLeftFromCenter} 
                size="small" 
                style={{ color: 'var(--ds-icon-secondary)' }} 
              />
            </DSButton>
            
            {/* Close button */}
            <DSButton 
              variant="tertiary" 
              size="small" 
              iconOnly 
              aria-label="Close panel"
              onClick={handleClosePanel}
            >
              <Icon icon={faXmark} size="small" style={{ color: 'var(--ds-icon-secondary)' }} />
            </DSButton>
          </div>
        </div>

        <div className="ds-chat-panel-container">
          <div className="ds-chat-panel-body">
            {children}
          </div>

          {footer && (
            <div className="ds-chat-panel-footer">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
