
import React from 'react';
import { Link } from 'react-router-dom';
import { CLASSES } from '../constants';
import { ExternalLink, Terminal, Cpu, Globe } from 'lucide-react';

const ProjectPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 font-poppins mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#0b0b45] to-[#00a5bc]">Student Demo Projects</h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">Explore the amazing things our students are building. From simple games in Class 3 to complex web apps in Class 12.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CLASSES.map((cls) => (
            <div key={cls.id} className="group bg-white rounded-[2.5rem] p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full">
              <div className={`w-14 h-14 ${cls.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:rotate-6 transition-transform shrink-0`}>
                {cls.id <= 5 ? <Cpu className="w-8 h-8" /> : cls.id <= 8 ? <Terminal className="w-8 h-8" /> : <Globe className="w-8 h-8" />}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{cls.label} Projects</h3>
              <p className="text-gray-500 mb-6 flex-grow">Check out the top demo projects created by {cls.label} students using {cls.id > 8 ? 'Full Stack Technologies' : 'Scratch & Basic Coding'}.</p>
              
              <div className="space-y-4 mb-8">
                {[1, 2].map((p) => (
                  <div key={p} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl group/item hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100">
                    <span className="font-semibold text-gray-700">Project {p}: {cls.id > 8 ? 'E-Commerce Site' : 'Maze Game'}</span>
                    <button className="p-2 bg-white rounded-xl shadow-sm text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <Link 
                to={`/projects/${cls.id}`}
                className="w-full py-4 bg-[#0b0b45] text-white rounded-2xl font-bold hover:bg-[#00a5bc] transition-all shadow-xl text-center group-hover:-translate-y-1"
              >
                Open Project Dashboard
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
