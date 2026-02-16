
import React, { useState } from 'react';
import { CLASSES } from '../constants';
import { Trophy, FileText, Download, Calendar, Search } from 'lucide-react';

const ChallengesPage: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<number | null>(null);

  const mockChallenges = [
    { id: 1, title: 'Logical Reasoning Set A', date: '2024-11-20', pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
    { id: 2, title: 'Programming Fundamentals Quiz', date: '2024-11-15', pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
    { id: 3, title: 'Advanced Debugging Tasks', date: '2024-11-10', pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-yellow-100 rounded-3xl flex items-center justify-center text-yellow-600 mx-auto mb-6 shadow-xl rotate-12">
            <Trophy className="w-10 h-10" />
          </div>
          <h1 className="text-5xl font-extrabold text-gray-900 font-poppins mb-6">Weekly Challenges</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">Push your limits with our curated set of challenges. New sets released every Monday.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Class Sidebar */}
          <div className="lg:col-span-1 space-y-3">
            <h3 className="font-bold text-gray-900 mb-4 px-2 uppercase tracking-widest text-sm">Select Class</h3>
            {CLASSES.map((cls) => (
              <button
                key={cls.id}
                onClick={() => setSelectedClass(cls.id)}
                className={`w-full text-left px-6 py-4 rounded-2xl font-bold transition-all flex items-center justify-between group ${selectedClass === cls.id ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'}`}
              >
                <span>{cls.label}</span>
                <Trophy className={`w-4 h-4 transition-transform group-hover:scale-125 ${selectedClass === cls.id ? 'text-white' : 'text-blue-200'}`} />
              </button>
            ))}
          </div>

          {/* Challenges List */}
          <div className="lg:col-span-3">
            {selectedClass ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold text-gray-900">Challenges for Class {selectedClass}</h2>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="text" placeholder="Search sets..." className="pl-10 pr-4 py-2 bg-white border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                  </div>
                </div>

                {mockChallenges.map((challenge) => (
                  <div key={challenge.id} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between group hover:shadow-xl transition-all">
                    <div className="flex items-center space-x-6">
                      <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900">{challenge.title}</h4>
                        <div className="flex items-center text-gray-400 text-sm mt-1">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>Published on {challenge.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 md:mt-0 flex space-x-3">
                      <a href={challenge.pdfUrl} target="_blank" rel="noreferrer" className="flex-1 md:flex-none px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all text-center">
                        View Online
                      </a>
                      <a href={challenge.pdfUrl} download className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                        <Download className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-[3rem] p-20 text-center border-2 border-dashed border-gray-100">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                  <Search className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-400">Select a class to view challenge sets</h3>
                <p className="text-gray-400 mt-2">Find class-specific worksheets and competition questions.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengesPage;
