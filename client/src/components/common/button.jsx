/**
 * @file button.jsx
 * @description Reusable, highly-styled button component supporting diverse variants and states
 */

import React from 'react';

/**
 * Custom button component
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button label / element
 * @param {'primary'|'secondary'|'outline'|'danger'} [props.variant='primary'] - Style variant
 * @param {'sm'|'md'|'lg'} [props.size='md'] - Button size
 * @param {boolean} [props.isLoading=false] - If true, displays loading spinner
 * @param {boolean} [props.fullWidth=false] - If true, spans full width
 * @param {React.ButtonHTMLAttributes<HTMLButtonElement>} [props.rest] - standard HTML button props
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  className = '',
  disabled,
  ...rest
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-950 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98]';
  
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base'
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white shadow-lg shadow-primary-900/20 focus:ring-primary-500 border border-transparent',
    secondary: 'bg-gradient-to-r from-secondary-600 to-secondary-500 hover:from-secondary-500 hover:to-secondary-400 text-white shadow-lg shadow-secondary-900/10 focus:ring-secondary-500 border border-transparent',
    outline: 'border border-dark-700 bg-dark-900/40 hover:bg-dark-800 text-dark-100 hover:text-white focus:ring-dark-500',
    danger: 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-950/20 focus:ring-red-500 border border-transparent'
  };

  const widthStyle = fullWidth ? 'w-full' : '';

  return (
    <button
      disabled={disabled || isLoading}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
      {...rest}
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Loading...
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
export { Button };
