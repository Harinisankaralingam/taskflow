import React from 'react';
import { getInitials } from '../../utils/helpers';

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-16 w-16 text-lg',
  xl: 'h-24 w-24 text-2xl',
};

const Avatar = ({ name = '', src, size = 'md', className = '' }) => {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover ring-2 ring-white dark:ring-panel-dark ${className}`}
      />
    );
  }

  return (
    <div
      className={`${sizes[size]} flex items-center justify-center rounded-full bg-brand-gradient font-semibold text-white ring-2 ring-white dark:ring-panel-dark ${className}`}
    >
      {getInitials(name) || '?'}
    </div>
  );
};

export default Avatar;
