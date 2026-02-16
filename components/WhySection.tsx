
import React from 'react';
import { WHY_US_CARDS } from '../constants';

const WhySection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="text-3xl font-extrabold text-[#0b0b45] sm:text-4xl font-poppins">
          Why Choose <span className="text-[#00a5bc]">BrightXLearn</span>?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
          We believe in practical knowledge over rote memorization.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {WHY_US_CARDS.map((card, idx) => {
            const Icon = card.icon;
            // Use Brand Color for first icon if it was blue
            const iconColor = card.color.includes('blue') ? 'bg-cyan-100 text-[#00a5bc]' : card.color;
            return (
              <div 
                key={idx} 
                className="bg-white p-8 rounded-[3rem] shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group"
              >
                <div className={`${iconColor} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#0b0b45] mb-4">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
