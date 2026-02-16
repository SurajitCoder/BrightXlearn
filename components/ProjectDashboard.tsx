
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CLASSES } from '../constants';
import { ClassGrade } from '../types';
import { ArrowLeft, Cpu, Terminal, Globe, ExternalLink, Github, Monitor, Code2, Users, Trophy } from 'lucide-react';

const ProjectDashboard: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedClass, setSelectedClass] = useState<ClassGrade | null>(null);

  useEffect(() => {
    const cls = CLASSES.find((c) => c.id === Number(id));
    if (cls) {
      setSelectedClass(cls);
    }
    window.scrollTo(0, 0);
  }, [id]);

  if (!selectedClass) return <div className="p-20 text-center">Dashboard not found</div>;

  const mockProjects = [
    {
      title: selectedClass.id > 8 ? "AI Weather Station" : "The Enchanted Maze",
      author: "Aman Gupta",
      description: selectedClass.id > 8 
        ? "A real-time dashboard fetching weather data from multiple APIs and predicting local conditions using a basic ML model."
        : "A logic-heavy game built with Scratch where players navigate obstacles and solve math puzzles to advance.",
      tags: selectedClass.id > 8 ? ["React", "Python", "API"] : ["Scratch", "Logic", "Animation"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800"
    },
    {
      title: selectedClass.id > 8 ? "Social Media for Coders" : "Space Explorer",
      author: "Ishita Roy",
      description: selectedClass.id > 8
        ? "A full-stack social networking platform where users can share code snippets and collaborate on small scripts."
        : "An arcade-style game focusing on physics and gravity concepts, designed to teach basic coordinate systems.",
      tags: selectedClass.id > 8 ? ["Node.js", "MongoDB", "Auth"] : ["Scratch", "Physics", "Game Design"],
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800"
    },
    {
      title: selectedClass.id > 8 ? "E-Voting Blockchain Demo" : "Digital Greeting Card",
      author: "Sourav Paul",
      description: selectedClass.id > 8
        ? "A proof-of-concept for secure voting using a simple local blockchain structure and encrypted user keys."
        : "An interactive, animated card with custom music and effects triggered by user clicks and keyboard inputs.",
      tags: selectedClass.id > 8 ? ["Crypto", "Security", "JS"] : ["Interaction", "Design", "Color Theory"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Dashboard Header */}
      <div className={`relative ${selectedClass.color} pt-20 pb-40 overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
          <Link to="/projects" className="inline-flex items-center mb-10 font-bold text-white/80 hover:text-white transition-colors group">
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to All Projects
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div className="flex items-center space-x-4 mb-4">
                 <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl">
                    {selectedClass.id <= 5 ? <Cpu className="w-8 h-8" /> : selectedClass.id <= 8 ? <Terminal className="w-8 h-8" /> : <Globe className="w-8 h-8" />}
                 </div>
                 <span className="text-sm font-black uppercase tracking-[0.3em] opacity-80">Student Showcase</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black font-poppins mb-4">{selectedClass.label} Dashboard</h1>
              <p className="text-xl md:text-2xl opacity-90 font-medium max-w-2xl">
                A gallery of the best digital creations from our Grade {selectedClass.id} engineers.
              </p>
            </div>
            
            <div className="flex space-x-4">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-4 rounded-3xl text-center min-w-[120px]">
                <p className="text-3xl font-black">24</p>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Submitted</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-4 rounded-3xl text-center min-w-[120px]">
                <p className="text-3xl font-black">5</p>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Gold Class</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 pb-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Feed */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-[3rem] p-1 shadow-2xl shadow-gray-200">
               <div className="px-10 py-8 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-2xl font-black text-[#0b0b45]">Top Projects This Month</h2>
                  <div className="flex items-center space-x-2 text-emerald-500 font-bold text-sm bg-emerald-50 px-4 py-2 rounded-full">
                    <Trophy className="w-4 h-4" />
                    <span>Updated Recently</span>
                  </div>
               </div>
               
               <div className="divide-y divide-gray-100">
                  {mockProjects.map((project, idx) => (
                    <div key={idx} className="p-10 hover:bg-gray-50/50 transition-colors group">
                      <div className="flex flex-col md:flex-row gap-10">
                        <div className="md:w-1/3 aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg border-2 border-white">
                          <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        </div>
                        <div className="md:w-2/3 flex flex-col">
                          <div className="flex items-center justify-between mb-2">
                             <h3 className="text-2xl font-black text-[#0b0b45] group-hover:text-[#00a5bc] transition-colors">{project.title}</h3>
                             <div className="flex space-x-1">
                               {project.tags.map(tag => (
                                 <span key={tag} className="px-2 py-1 bg-gray-100 text-[10px] font-black rounded-md text-gray-500">{tag}</span>
                               ))}
                             </div>
                          </div>
                          <p className="text-gray-500 text-sm font-medium mb-6 leading-relaxed">
                            {project.description}
                          </p>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden">
                                <img src={`https://i.pravatar.cc/100?u=${project.author}`} alt={project.author} />
                              </div>
                              <div>
                                <p className="text-xs font-black text-[#0b0b45]">{project.author}</p>
                                <p className="text-[10px] text-gray-400 font-bold">Student Creator</p>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                               <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-[#00a5bc] hover:border-[#00a5bc] transition-all">
                                 <Github className="w-5 h-5" />
                               </button>
                               <button className="flex items-center space-x-2 px-6 py-3 bg-[#0b0b45] text-white rounded-xl font-bold text-sm hover:bg-[#00a5bc] transition-all shadow-lg">
                                 <Monitor className="w-4 h-4" />
                                 <span>Live Demo</span>
                               </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
             {/* Stats Card */}
             <div className="bg-[#0b0b45] p-10 rounded-[3rem] text-white shadow-xl">
               <h3 className="text-xl font-black mb-8 flex items-center">
                 <Code2 className="w-6 h-6 mr-3 text-[#00a5bc]" />
                 Class Metrics
               </h3>
               <div className="space-y-6">
                 <div>
                   <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2 opacity-60">
                     <span>Code Quality</span>
                     <span>92%</span>
                   </div>
                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                     <div className="h-full bg-[#00a5bc] w-[92%]"></div>
                   </div>
                 </div>
                 <div>
                   <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2 opacity-60">
                     <span>Logic Complexity</span>
                     <span>85%</span>
                   </div>
                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                     <div className="h-full bg-indigo-500 w-[85%]"></div>
                   </div>
                 </div>
                 <div>
                   <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2 opacity-60">
                     <span>UI / Design</span>
                     <span>78%</span>
                   </div>
                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                     <div className="h-full bg-pink-500 w-[78%]"></div>
                   </div>
                 </div>
               </div>
               
               <div className="mt-12 pt-8 border-t border-white/10">
                 <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Users className="w-6 h-6 text-[#00a5bc]" />
                    </div>
                    <div>
                       <p className="text-2xl font-black">128</p>
                       <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">Total PRs Merged</p>
                    </div>
                 </div>
               </div>
             </div>

             {/* CTA Sidebar */}
             <div className="bg-gray-50 border border-gray-100 p-10 rounded-[3rem]">
               <h4 className="text-lg font-black text-[#0b0b45] mb-4">Want to Feature Here?</h4>
               <p className="text-gray-500 text-sm font-medium mb-8 leading-relaxed">
                 Submit your latest project to our review committee. High-quality projects get featured on the global dashboard.
               </p>
               <button className="w-full py-4 bg-white border-2 border-gray-100 rounded-2xl text-[#0b0b45] font-black hover:border-[#00a5bc] hover:text-[#00a5bc] transition-all flex items-center justify-center space-x-2">
                  <ExternalLink className="w-4 h-4" />
                  <span>Submit Project</span>
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDashboard;
