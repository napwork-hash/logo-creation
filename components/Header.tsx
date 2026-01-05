
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">AuraIcon</h1>
        </div>
        <nav className="hidden md:flex items-center space-x-6">
          <span className="text-sm font-medium text-slate-500 hover:text-slate-900 cursor-pointer">Styles</span>
          <span className="text-sm font-medium text-slate-500 hover:text-slate-900 cursor-pointer">Presets</span>
          <span className="text-sm font-medium text-slate-500 hover:text-slate-900 cursor-pointer">About</span>
        </nav>
      </div>
    </header>
  );
};

export default Header;
