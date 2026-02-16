
import React, { useState } from 'react';
import { CLASSES, GALLERY_IMAGES } from '../constants';
import { Camera, Image as ImageIcon } from 'lucide-react';

const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<number | 'all'>('all');

  const filteredImages = filter === 'all' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.class === filter);

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 font-poppins mb-6">Student Moments</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">Capturing the journey of coding, learning, and success at BrightXLearn.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button 
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-xl font-bold transition-all ${filter === 'all' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            All Classes
          </button>
          {CLASSES.map(cls => (
            <button 
              key={cls.id}
              onClick={() => setFilter(cls.id)}
              className={`px-6 py-2 rounded-xl font-bold transition-all ${filter === cls.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {cls.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((img, idx) => (
            <div key={idx} className="group relative rounded-[2.5rem] overflow-hidden aspect-[16/9] shadow-lg animate-in fade-in zoom-in duration-500">
              <img src={img.url} alt={img.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                <div className="flex items-center space-x-2 text-white/70 text-xs mb-2 uppercase tracking-widest font-bold">
                  <Camera className="w-3 h-3" />
                  <span>Class {img.class}</span>
                </div>
                <h4 className="text-white text-xl font-bold">{img.label}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;
