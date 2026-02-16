
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40 bg-white">
      {/* Decorative background blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-[#00a5bc] rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-50 text-[#00a5bc] text-sm font-semibold mb-6 animate-bounce">
              <span className="flex h-2 w-2 rounded-full bg-[#00a5bc]"></span>
              <span>Enrollment Open for 2024-25 Session</span>
            </div>
            <h1 className="text-4xl tracking-tight font-extrabold text-[#0b0b45] sm:text-5xl md:text-6xl lg:text-7xl font-poppins">
              Empowering Minds Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00a5bc] to-[#0b0b45]">Computer Science</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 sm:text-xl lg:text-lg xl:text-xl max-w-3xl">
              Welcome to BrightXLearn. We provide the most comprehensive computer tuition classes for students from Class 3 to 12. Master coding, logic, and digital literacy with our personalized learning paths.
            </p>
            <div className="mt-10 sm:flex sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/explore"
                className="group flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-2xl text-white bg-[#00a5bc] hover:bg-[#008ba0] md:text-lg transition-all shadow-xl hover:shadow-cyan-200 hover:-translate-y-1"
              >
                Learn More
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link 
                to="/projects"
                className="flex items-center justify-center px-8 py-4 border-2 border-gray-100 text-base font-bold rounded-2xl text-[#0b0b45] bg-white hover:bg-gray-50 md:text-lg transition-all shadow-lg hover:border-cyan-100"
              >
                See Projects
                <Play className="ml-2 w-4 h-4 text-[#00a5bc]" />
              </Link>
            </div>
          </div>
          
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-5 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-[3rem] shadow-2xl overflow-hidden group border-4 border-white">
              <img
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000"
                alt="Student coding"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b45]/60 to-transparent flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl border border-white/30 transform transition-all group-hover:scale-105">
                   <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                        <Code className="text-[#00a5bc] w-6 h-6" />
                      </div>
                      <div className="text-white">
                        <p className="font-bold text-lg leading-tight">1,200+ Students</p>
                        <p className="text-sm text-gray-200">Already Certified</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
