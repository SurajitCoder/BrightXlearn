
import React from 'react';
import { Link } from 'react-router-dom';
import { Layout, Terminal } from 'lucide-react';
import { CLASSES } from '../constants';

const ExploreSection: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="explore">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center lg:text-left">
        <div className="lg:flex lg:items-end lg:justify-between">
          <div>
            <h2 className="text-4xl font-extrabold text-[#0b0b45] font-poppins">Explore Curriculums</h2>
            <p className="mt-4 text-xl text-gray-500 max-w-3xl">
              From foundational concepts to advanced software development, we cover it all. Pick your class to begin.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CLASSES.map((cls) => (
            <div 
              key={cls.id} 
              className="relative group bg-white border border-gray-100 rounded-[2.5rem] p-6 transition-all duration-500 hover:shadow-2xl hover:border-[#00a5bc]/20"
            >
              {/* Card Background Color Accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${cls.color} opacity-[0.03] rounded-bl-full transition-all duration-500 group-hover:opacity-10`}></div>
              
              <div className="relative">
                <div className={`w-14 h-14 ${cls.color} rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg transition-all duration-500 group-hover:rotate-6 group-hover:scale-110`}>
                  {cls.id > 8 ? <Terminal className="w-7 h-7" /> : <Layout className="w-7 h-7" />}
                </div>
                
                <h3 className="text-2xl font-bold text-[#0b0b45] mb-2 font-poppins">{cls.label}</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  {cls.description}
                </p>
                
                <Link 
                  to={`/class/${cls.id}`}
                  className="block w-full py-4 text-center bg-transparent border-2 border-gray-100 rounded-2xl font-bold text-gray-700 transition-all hover:bg-[#00a5bc] hover:text-white hover:border-[#00a5bc] shadow-sm"
                >
                  Open Curriculum
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
