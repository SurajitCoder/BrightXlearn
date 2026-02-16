
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import AnimatedLogo from './AnimatedLogo';
import { NAV_ITEMS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex-shrink-0">
            <AnimatedLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 lg:space-x-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`group flex flex-col items-center px-4 py-2 text-sm font-bold transition-all duration-300 rounded-xl ${
                    isActive ? 'text-[#00a5bc] bg-cyan-50' : 'text-gray-600 hover:text-[#00a5bc] hover:bg-gray-50'
                  }`}
                >
                  <Icon className={`w-5 h-5 mb-1 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1 ${
                    isActive ? 'animate-pulse' : ''
                  }`} />
                  <span className="text-[9px] uppercase tracking-[0.2em] font-extrabold">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-400 hover:text-[#00a5bc] hover:bg-cyan-50 focus:outline-none transition-all"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 py-4 px-2 space-y-1 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all ${
                  isActive ? 'bg-[#00a5bc] text-white' : 'text-gray-600 hover:bg-cyan-50 hover:text-[#00a5bc]'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-base font-bold uppercase tracking-widest">{item.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Header;
