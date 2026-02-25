import {Icon} from '@/components/ui/icon'
import {useUI} from '@/context/UIContext'
import {faBars} from '@fortawesome/pro-solid-svg-icons'
import type {ReactNode} from 'react'
import {Sidebar} from './Sidebar'
import {TopNav} from './TopNav'

interface LayoutProps {
  children: ReactNode
}

export function Layout({children}: LayoutProps) {
  const {isMobileSidebarOpen, setIsMobileSidebarOpen, isMobileViewport} = useUI()

  return (
    <div className="layout-container flex min-h-screen bg-background">
      {isMobileViewport && !isMobileSidebarOpen && (
        <button
          type="button"
          className="mobile-hamburger-btn"
          onClick={() => setIsMobileSidebarOpen(true)}
          aria-label="Open menu"
        >
          <Icon icon={faBars} />
        </button>
      )}

      {isMobileViewport && isMobileSidebarOpen && (
        <div
          className="mobile-sidebar-overlay"
          onClick={() => setIsMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`sidebar-wrapper ${isMobileViewport ? 'mobile' : ''} ${isMobileSidebarOpen ? 'open' : ''}`}
      >
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col">
        <TopNav />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
