import React from 'react';

export function Brand() {
  return (
    <div className="flex items-center gap-2">
      <svg
        className="h-8 w-8"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="16"
          cy="16"
          r="14"
          stroke="url(#gradient)"
          strokeWidth="2"
          className="animate-pulse"
        />
        <circle
          cx="16"
          cy="16"
          r="10"
          stroke="url(#gradient)"
          strokeWidth="1.5"
          opacity="0.5"
        />
        <circle
          cx="16"
          cy="16"
          r="6"
          stroke="url(#gradient)"
          strokeWidth="1"
          opacity="0.3"
        />
        <defs>
          <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="50%" stopColor="#c026d3" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
        </defs>
      </svg>
      <span className="text-lg font-bold tracking-tight">AI Automation Circle</span>
    </div>
  );
}

