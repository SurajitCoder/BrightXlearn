
import React from 'react';

const AnimatedLogo: React.FC = () => {
  return (
    <div className="flex items-center group cursor-pointer select-none">
      <div className="relative flex items-center font-poppins h-10 overflow-hidden">
        {/* Bright Text in Dark Navy */}
        <span className="text-[#0b0b45] font-extrabold text-3xl tracking-tighter">
          Bright
        </span>
        
        {/* The X - stylized and overlapping */}
        <span className="relative z-10 text-[#1a1a66] font-black text-4xl -ml-1 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
          X
        </span>

        {/* LEARN Block in Teal/Cyan */}
        <div className="bg-[#00a5bc] h-full flex items-center px-4 -ml-2 rounded-r-md transition-all duration-500 group-hover:pr-6">
          <span className="text-white font-bold text-2xl tracking-[0.2em] uppercase">
            Learn
          </span>
        </div>
        
        {/* Animated Shine Effect */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default AnimatedLogo;
