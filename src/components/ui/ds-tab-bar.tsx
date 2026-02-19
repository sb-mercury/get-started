import * as React from 'react';
import { cn } from '@/lib/utils';

export type DSTabBarTab<T extends string = string> =
  | T
  | {
      value: T;
      label: string;
      icon?: React.ReactNode;
      badge?: React.ReactNode | number;
    };

export interface DSTabBarProps<T extends string = string> {
  tabs: DSTabBarTab<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  'aria-label'?: string;
}

function getTabDetails<T extends string>(
  tab: DSTabBarTab<T>
): { value: T; label: string; icon?: React.ReactNode; badge?: React.ReactNode | number } {
  if (typeof tab === 'string') {
    return { value: tab, label: tab };
  }
  return tab;
}

export function DSTabBar<T extends string = string>({
  tabs,
  value,
  onChange,
  className,
  'aria-label': ariaLabel = 'Tabs',
}: DSTabBarProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn('ds-tab-bar', className)}
    >
      {tabs.map((tab) => {
        const { value: tabValue, label, icon, badge } = getTabDetails(tab);
        const isActive = value === tabValue;
        return (
          <button
            key={tabValue}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${tabValue}`}
            id={`tab-${tabValue}`}
            onClick={() => onChange(tabValue)}
            className={cn('ds-tab-bar__tab', isActive && 'ds-tab-bar__tab--active')}
          >
            <span className="ds-tab-bar__tab-content">
              {icon && <span className="ds-tab-bar__tab-icon">{icon}</span>}
              <span className="ds-tab-bar__tab-label">{label}</span>
              {badge !== undefined && badge !== null && (
                <span className="ds-tab-bar__tab-badge">
                  {typeof badge === 'number' ? badge : badge}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
