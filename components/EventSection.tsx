
import React from 'react';
import { Calendar, Youtube, Play, ExternalLink } from 'lucide-react';
import { UPCOMING_EVENTS, YOUTUBE_VIDEOS } from '../constants';

const EventSection: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden" id="events">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-[#0b0b45] font-poppins mb-4">Events & Media</h2>
          <p className="text-xl text-gray-500">Stay updated with our latest workshops and educational content.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Upcoming Events Column */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#0b0b45] font-poppins">Upcoming Events</h3>
            </div>
            
            <div className="space-y-8">
              {UPCOMING_EVENTS.slice(0, 2).map((event, idx) => (
                <div 
                  key={idx} 
                  className="group relative aspect-video rounded-[2.5rem] overflow-hidden shadow-lg border-4 border-white transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
                >
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Subtle decorative overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b45]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              ))}
            </div>
          </div>

          {/* YouTube Videos Column */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-600">
                <Youtube className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#0b0b45] font-poppins">Latest Lessons</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {YOUTUBE_VIDEOS.map((video, idx) => (
                <div 
                  key={idx} 
                  className="group bg-gray-50 rounded-[2rem] overflow-hidden border border-transparent hover:border-red-100 hover:bg-white hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                        <Play className="w-6 h-6 fill-current" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="font-bold text-[#0b0b45] mb-2 line-clamp-1">{video.title}</h4>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400 font-medium">{video.views}</span>
                      <a 
                        href={`https://youtube.com/watch?v=${video.videoId}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-red-600 hover:text-red-700 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a 
                href="https://youtube.com/@BrightXLearn" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold transition-all shadow-xl shadow-red-100 hover:-translate-y-1"
              >
                <Youtube className="w-5 h-5 mr-2" />
                Subscribe to our YouTube Channel
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventSection;
