/**
 * @file loading-spinner.jsx
 * @description Centered loading spinner animation for data retrieval loaders
 */

import React from 'react';

const LoadingSpinner = ({ size = 'md', message = 'Loading content...' }) => {
  const sizeClasses = {
    sm: 'h-6 w-6 border-2',
    md: 'h-12 w-12 border-3',
    lg: 'h-16 w-16 border-4'
  };

  return (
    <div className="flex flex-col items-center justify-center py-20 w-full">
      <div className={`animate-spin rounded-full border-t-primary-500 border-dark-800 ${sizeClasses[size]}`} />
      {message && (
        <span className="text-xs font-semibold text-dark-400 mt-4 tracking-wider uppercase">
          {message}
        </span>
      )}
    </div>
  );
};

export default LoadingSpinner;
export { LoadingSpinner };
