import React, { ReactNode } from 'react';

interface PageLayoutProps {
  children: ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <div className="px-6 pt-6 pb-3 flex items-center justify-between">
        <div className="w-10 h-10 bg-gray-900 rounded-2xl flex items-center justify-center transform rotate-45">
          <div className="grid grid-cols-2 gap-0.5 transform -rotate-45">
            <div className="w-2 h-2 bg-white rounded-sm"></div>
            <div className="w-2 h-2 bg-white rounded-sm"></div>
            <div className="w-2 h-2 bg-white rounded-sm"></div>
            <div className="w-2 h-2 bg-white rounded-sm"></div>
          </div>
        </div>
        <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center transition-all duration-200 hover:bg-gray-50 focus:outline-none">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="2" fill="#666"/>
            <line x1="10" y1="2" x2="10" y2="6" stroke="#666" strokeWidth="2" strokeLinecap="round"/>
            <line x1="10" y1="14" x2="10" y2="18" stroke="#666" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-6 pb-28">
        {children}
      </div>
    </div>
  );
};