/**
 * @file input.jsx
 * @description Standardized input field supporting labels, helpers, and validation highlights
 */

import React from 'react';

/**
 * Custom Input component
 * @param {Object} props
 * @param {string} props.label - Input field label
 * @param {string} [props.error] - Validation error message
 * @param {string} [props.helperText] - Supplementary description text
 * @param {React.InputHTMLAttributes<HTMLInputElement>} [props.rest] - standard HTML input props
 */
const Input = ({
  label,
  error,
  helperText,
  className = '',
  id,
  type = 'text',
  ...rest
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`flex flex-col space-y-1.5 w-full ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-semibold uppercase tracking-wider text-dark-400"
        >
          {label}
        </label>
      )}
      <input
        type={type}
        id={inputId}
        className={`w-full px-4 py-3 bg-dark-900 border ${
          error ? 'border-red-500/80 focus:ring-red-500/30' : 'border-dark-800 focus:ring-primary-500/20 focus:border-primary-500/70'
        } rounded-xl text-sm text-dark-100 placeholder-dark-500 focus:outline-none focus:ring-4 transition-all duration-200`}
        {...rest}
      />
      {error ? (
        <span className="text-xs text-red-500 font-medium">{error}</span>
      ) : helperText ? (
        <span className="text-xs text-dark-500">{helperText}</span>
      ) : null}
    </div>
  );
};

export default Input;
export { Input };
