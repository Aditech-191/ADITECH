import React from 'react';

export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Background Glow */}
      <div className="absolute inset-0 bg-brand-cyan/20 blur-xl rounded-full"></div>
      
      {/* Circuit Logo SVG */}
      <svg
        viewBox="0 0 100 100"
        className="relative w-full h-full drop-shadow-[0_0_8px_rgba(0,242,255,0.5)] transition-transform hover:scale-110 duration-500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Frame (Optional, based on logo style) */}
        
        {/* Circuit Lines */}
        <path
          d="M20 70 L20 40 L50 15 L80 40 L80 70 M35 70 L35 45 M65 70 L65 45 M35 55 L65 55"
          stroke="url(#logo-gradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Stylized 'A' and 'T' Connection */}
        <path
          d="M20 40 L35 40 M80 40 L65 40"
          stroke="url(#logo-gradient)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* The Upward Arrow */}
        <path
          d="M50 15 L50 5 M45 10 L50 5 L55 10"
          stroke="url(#logo-gradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Circuit Nodes (Dots) */}
        <circle cx="20" cy="70" r="3" fill="url(#logo-gradient)" />
        <circle cx="80" cy="70" r="3" fill="url(#logo-gradient)" />
        <circle cx="35" cy="70" r="3" fill="url(#logo-gradient)" />
        <circle cx="65" cy="70" r="3" fill="url(#logo-gradient)" />
        <circle cx="20" cy="40" r="3" fill="url(#logo-gradient)" />
        <circle cx="80" cy="40" r="3" fill="url(#logo-gradient)" />
        
        {/* Nodes on top */}
        <circle cx="35" cy="40" r="2" fill="white" fillOpacity="0.5" />
        <circle cx="65" cy="40" r="2" fill="white" fillOpacity="0.5" />
        
        <defs>
          <linearGradient id="logo-gradient" x1="20" y1="15" x2="80" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0072ff" />
            <stop offset="1" stopColor="#00f2ff" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
