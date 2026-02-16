
import React from 'react';
import { Star, Quote, Map } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="text-4xl font-extrabold text-gray-900 font-poppins mb-4">What Our Students Say</h2>
        <p className="text-xl text-gray-500">Real stories from students who are mastering computer science.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <div 
              key={idx}
              className="group relative flex flex-col bg-gray-50 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:bg-white border border-transparent hover:border-gray-100"
            >
              <div className="flex flex-col h-full p-8">
                {/* User Section */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <img 
                      src={item.photo} 
                      alt={item.name} 
                      className="w-full h-full rounded-2xl object-cover shadow-md group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-1 rounded-lg shadow-lg">
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{item.name}</h4>
                    <p className="text-blue-600 text-sm font-medium">{item.grade}</p>
                  </div>
                </div>

                {/* Review Section */}
                <div className="relative flex-1">
                  <Quote className="absolute -top-2 -left-2 w-12 h-12 text-blue-100 opacity-50 transition-transform group-hover:scale-125 group-hover:rotate-12" />
                  <p className="relative text-gray-600 leading-relaxed italic">
                    "{item.review}"
                  </p>
                </div>

                <div className="mt-8 flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://maps.google.com/?q=BrightXLearn+Academy+Diamond+Harbour" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-white border-2 border-gray-100 text-gray-800 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:border-blue-100 transition-all hover:-translate-y-1 group"
          >
            <Map className="mr-3 w-5 h-5 text-blue-600 group-hover:animate-bounce" />
            Give us a Google Map Review
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
