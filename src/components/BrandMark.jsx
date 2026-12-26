import React from 'react';

export function BrandMark({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4C11.58 4 8 7.58 8 12C8 14.2 10.2 15.8 12.2 14.6C13.7 13.7 14 11.7 13.6 10.1C13.2 8.7 14.3 7.5 16 7.5C18.5 7.5 20.5 9.5 20.5 12V16H24.5V12C24.5 7.58 20.7 4 16 4Z"
        fill="currentColor"
      />
      <path
        d="M28 16C28 11.58 24.42 8 20 8C17.8 8 16.2 10.2 17.4 12.2C18.3 13.7 20.3 14 21.9 13.6C23.3 13.2 24.5 14.3 24.5 16C24.5 18.5 22.5 20.5 20 20.5H16V24.5H20C24.42 24.5 28 20.7 28 16Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M16 28C20.42 28 24 24.42 24 20C24 17.8 21.8 16.2 19.8 17.4C18.3 18.3 18 20.3 18.4 21.9C18.8 23.3 17.7 24.5 16 24.5C13.5 24.5 11.5 22.5 11.5 20V16H7.5V20C7.5 24.42 11.3 28 16 28Z"
        fill="currentColor"
      />
      <path
        d="M4 16C4 20.42 7.58 24 12 24C14.2 24 15.8 21.8 14.6 19.8C13.7 18.3 11.7 18 10.1 18.4C8.7 18.8 7.5 17.7 7.5 16C7.5 13.5 9.5 11.5 12 11.5H16V7.5H12C7.58 7.5 4 11.3 4 16Z"
        fill="currentColor"
        opacity="0.92"
      />
    </svg>
  );
}
