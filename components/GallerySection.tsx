
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';
import { GALLERY_IMAGES } from '../constants';

const GallerySection: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-extrabold text-gray-900 font-poppins">Our Learning Space</h2>
            <p className="mt-4 text-xl text-gray-500">
              Glimpses of our interactive classrooms and students building amazing projects.
            </p>
          </div>
          <Link to="/gallery" className="mt-6 md:mt-0 inline-flex items-center text-blue-600 font-bold hover:text-blue-700 transition-colors group">
            View More Photos
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.slice(0, 6).map((img, idx) => (
            <div 
              key={idx} 
              className="group relative aspect-[16/9] rounded-[2.5rem] overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-[1.02] hover:-rotate-1"
            >
              <img 
                src={img.url} 
                alt={img.label} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <div className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-2 text-white">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <h4 className="text-white font-bold text-lg leading-tight">{img.label}</h4>
                <p className="text-white/70 text-xs">BrightXLearn Academy</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
