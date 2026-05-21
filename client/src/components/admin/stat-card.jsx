/**
 * @file stat-card.jsx
 * @description Beautiful visual statistic dashboard widget card
 */

import React from 'react';

/**
 * Stat Card Widget component
 * @param {Object} props
 * @param {string} props.title - Metric Title
 * @param {string|number} props.value - Metric Value
 * @param {React.ReactNode} props.icon - Graphic Icon
 * @param {string} [props.color='primary'] - Accent Color Theme
 */
const StatCard = ({ title, value, icon, color = 'primary' }) => {
  const colorMap = {
    primary: 'bg-primary-950/40 border-primary-500/10 text-primary-400',
    secondary: 'bg-secondary-950/40 border-secondary-500/10 text-secondary-400',
    accent: 'bg-accent-950/40 border-accent-500/10 text-accent-400',
    red: 'bg-red-950/40 border-red-500/10 text-red-400'
  };

  return (
    <div className="glass-panel hover-glow rounded-3xl p-6 flex items-center justify-between border-dark-800/80 transform transition-transform duration-300 hover:-translate-y-1">
      <div className="space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-dark-500">
          {title}
        </span>
        <h3 className="text-2xl font-extrabold text-white tracking-tight">
          {value}
        </h3>
      </div>
      <div className={`p-4 rounded-2xl border ${colorMap[color]} flex items-center justify-center`}>
        {icon}
      </div>
    </div>
  );
};

export default StatCard;
export { StatCard };
