import React from 'react';
import { Icon } from '@/components/ui/icon';
import { faArrowTrendUp, faArrowTrendDown } from '@/icons';
import type { Insight } from '../types';

export interface ScorecardProps {
  netCashflow: string;
  moneyIn: string;
  moneyOut: string;
  insights: Insight[];
}

const Scorecard: React.FC<ScorecardProps> = ({
  netCashflow,
  moneyIn,
  moneyOut,
  insights
}) => {
  return (
    <div 
      style={{ 
        backgroundColor: 'white',
        minWidth: '240px',
        width: '100%',
      }}
    >
      {/* Net Cashflow */}
      <div style={{ marginBottom: '16px', width: '100%' }}>
        <h2 
          className="text-body" 
          style={{ 
            marginBottom: '4px', 
            width: '100%', 
            color: 'var(--ds-text-secondary)',
          }}
        >
          Net Cashflow
        </h2>
        <div className="text-title-hero" style={{ whiteSpace: 'nowrap' }}>
          {netCashflow}
        </div>
      </div>

      {/* Money In and Money Out - Side by Side */}
      <div 
        className="flex"
        style={{ 
          marginBottom: '20px', 
          paddingBottom: '20px', 
          borderBottom: '1px solid var(--color-border-default)',
          gap: '40px',
        }}
      >
        <div style={{ minWidth: 0 }}>
          <h3 
            className="text-body-sm" 
            style={{ 
              marginBottom: '2px', 
              color: 'var(--ds-text-secondary)',
            }}
          >
            Money in
          </h3>
          <div className="text-title-secondary" style={{ whiteSpace: 'nowrap' }}>
            {moneyIn}
          </div>
        </div>
        <div style={{ minWidth: 0 }}>
          <h3 
            className="text-body-sm" 
            style={{ 
              marginBottom: '2px', 
              color: 'var(--ds-text-secondary)',
            }}
          >
            Money out
          </h3>
          <div className="text-title-secondary" style={{ whiteSpace: 'nowrap' }}>
            {moneyOut}
          </div>
        </div>
      </div>

      {/* Insights */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {insights.map((insight) => (
          <div key={insight.id}>
            {/* Title row with icon */}
            <div className="flex items-center gap-3" style={{ padding: 0 }}>
              <div style={{ flexShrink: 0 }}>
                <Icon 
                  icon={insight.type === 'positive' ? faArrowTrendUp : faArrowTrendDown} 
                  style={{ color: 'var(--ds-text-title)' }} 
                />
              </div>
              <p 
                className="text-body-sm-demi" 
                style={{ 
                  color: 'var(--ds-text-title)', 
                  lineHeight: 1.4,
                  margin: 0,
                  padding: 0,
                }}
              >
                {insight.title}
              </p>
            </div>
            {/* Description */}
            <p 
              className="text-body-sm" 
              style={{ 
                marginTop: '8px', 
                marginLeft: '28px',
                color: 'var(--ds-text-tertiary)', 
                lineHeight: 1.5,
              }}
            >
              {insight.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Scorecard;
