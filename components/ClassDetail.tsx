
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Download, FileText, X, CheckCircle, GraduationCap, Loader2 } from 'lucide-react';
import { CLASSES } from '../constants';
import { ClassGrade, Chapter } from '../types';

const ClassDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedClass, setSelectedClass] = useState<ClassGrade | null>(null);
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [isPdfLoading, setIsPdfLoading] = useState(true);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const cls = CLASSES.find((c) => c.id === Number(id));
    if (cls) {
      setSelectedClass(cls);
    }
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (activeChapter) {
      setIsPdfLoading(true);
    }
  }, [activeChapter]);

  if (!selectedClass) {
    return <div className="p-20 text-center">Class not found</div>;
  }

  // Helper to generate the PDF viewer URL
  // Using Google Docs Viewer as a proxy to avoid X-Frame-Options / CORS issues
  const getPdfViewerUrl = (pdfUrl: string) => {
    return `https://docs.google.com/viewer?url=${encodeURIComponent(pdfUrl)}&embedded=true`;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Detail Header */}
      <div className={`${selectedClass.color} pt-16 pb-48 text-white relative overflow-hidden transition-colors duration-500`}>
        {/* Decorative background blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full -mr-64 -mt-64 blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full -ml-32 -mb-32 blur-[80px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Link 
            to="/" 
            className="inline-flex items-center text-white/90 hover:text-white mb-10 transition-all font-bold group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Dashboard
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-black font-poppins mb-6 leading-tight drop-shadow-sm">
                {selectedClass.label} Curriculum
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-medium">
                Master your digital skills with our grade-specific structured learning path.
              </p>
            </div>
            
            <div className="flex items-center">
               <div className="bg-white/20 backdrop-blur-xl px-8 py-5 rounded-[2rem] border border-white/30 text-center shadow-xl min-w-[140px]">
                 <p className="text-4xl font-black mb-1">{selectedClass.chapters.length}</p>
                 <p className="text-[10px] uppercase tracking-[0.2em] font-black text-white/80">Chapters</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Chapters List Column */}
          <div className="lg:col-span-8 space-y-6">
            {selectedClass.chapters.map((chapter, index) => (
              <div 
                key={chapter.id}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100/50 flex flex-col sm:flex-row sm:items-center group transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="flex items-center mb-4 sm:mb-0 sm:mr-8">
                  <div className="w-20 h-20 rounded-[1.5rem] bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all duration-500 shadow-inner">
                    <span className="text-3xl font-black">{index + 1}</span>
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[#0b0b45] mb-2 group-hover:text-[#00a5bc] transition-colors">
                    {chapter.title}
                  </h3>
                  <p className="text-gray-500 font-medium text-base leading-relaxed">
                    {chapter.description}
                  </p>
                </div>
                
                <div className="mt-6 sm:mt-0 sm:ml-8">
                  <button 
                    onClick={() => setActiveChapter(chapter)}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#0b0b45] text-white font-bold text-lg transition-all hover:bg-[#00a5bc] hover:shadow-xl hover:shadow-cyan-100"
                  >
                    Study PDF
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-4">
            <div className="space-y-8 sticky top-28">
              {/* Learning Objectives Card */}
              <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-gray-200/50 border border-gray-100/50">
                <h4 className="text-xl font-black text-[#0b0b45] mb-8 flex items-center uppercase tracking-wider">
                  <BookOpen className="w-6 h-6 mr-3 text-[#00a5bc]" />
                  Learning Objectives
                </h4>
                <ul className="space-y-6">
                  {[
                    'Hardware Fundamentals', 
                    'Software Operating Systems', 
                    'Algorithmic Thinking', 
                    'Modern Web Standards'
                  ].map((obj, i) => (
                    <li key={i} className="flex items-start group">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mr-4 mt-0.5 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                        <CheckCircle className="w-4 h-4 text-emerald-600 group-hover:text-white" />
                      </div>
                      <span className="text-gray-600 font-bold text-base">{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mock Test Call-to-Action Card */}
              <div className="bg-blue-50/50 p-10 rounded-[3rem] border border-blue-100/50 shadow-lg relative overflow-hidden group">
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-100 rounded-full opacity-50 transition-transform group-hover:scale-150 duration-700"></div>
                
                <div className="relative">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-md mb-6">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <h5 className="text-2xl font-black text-blue-900 mb-4 leading-tight">Ready to Certification?</h5>
                  <p className="text-blue-700/80 font-medium text-sm mb-8">
                    Complete all chapters to unlock the final assessment exam and get your digital certificate.
                  </p>
                  <button className="w-full py-5 bg-[#3b82f6] text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-300 hover:bg-blue-700 hover:shadow-2xl transition-all hover:-translate-y-1">
                    Take Mock Test
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PDF Viewer Overlay */}
      {activeChapter && (
        <div className="fixed inset-0 z-[60] bg-[#0b0b45]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-6xl h-[90vh] rounded-[3.5rem] overflow-hidden shadow-2xl flex flex-col relative animate-in zoom-in-95 duration-300 border-8 border-white">
            <div className="px-8 py-6 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-5">
                <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center shadow-sm">
                  <FileText className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-[#0b0b45]">{activeChapter.title}</h3>
                  <p className="text-xs text-gray-400 font-black uppercase tracking-[0.2em]">Learning Resource Center</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <a 
                  href={activeChapter.pdfUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-6 py-3 bg-white border-2 border-gray-100 hover:border-[#00a5bc] hover:bg-cyan-50 rounded-2xl text-gray-700 font-black text-sm transition-all shadow-sm"
                >
                  <Download className="w-4 h-4 text-[#00a5bc]" />
                  <span>Download PDF</span>
                </a>
                <button 
                  onClick={() => setActiveChapter(null)}
                  className="w-12 h-12 flex items-center justify-center hover:bg-red-50 hover:text-red-500 rounded-2xl transition-all text-gray-400"
                >
                  <X className="w-7 h-7" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 bg-gray-200 relative">
              {isPdfLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100/80 z-20">
                  <Loader2 className="w-12 h-12 text-[#00a5bc] animate-spin mb-4" />
                  <p className="text-[#0b0b45] font-black text-sm uppercase tracking-widest">Encrypting Connection...</p>
                </div>
              )}
              
              <iframe 
                src={getPdfViewerUrl(activeChapter.pdfUrl)} 
                className={`w-full h-full border-none transition-opacity duration-500 ${isPdfLoading ? 'opacity-0' : 'opacity-100'}`}
                title="Chapter PDF Content"
                onLoad={() => setIsPdfLoading(false)}
              />
            </div>
            
            <div className="px-8 py-4 bg-white border-t border-gray-100 flex justify-between items-center">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Copyright © {currentYear} BrightXLearn Academy</p>
              <div className="flex items-center space-x-2 text-[10px] font-black text-[#00a5bc]">
                <span className="w-2 h-2 rounded-full bg-[#00a5bc] animate-pulse"></span>
                <span>SECURE PDF CLOUD VIEWER ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassDetail;
