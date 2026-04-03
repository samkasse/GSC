import React from 'react';

export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <img 
      src="https://static.wixstatic.com/media/b50d80_305264c1c59b4709931f0650935871d2~mv2.png" 
      alt="Gorilla Summit Coffee Logo" 
      className={`object-contain brightness-75 contrast-125 ${className}`}
      referrerPolicy="no-referrer"
    />
  );
}
