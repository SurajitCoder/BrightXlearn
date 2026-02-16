
import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Send } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 font-poppins mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-500">Have questions? We're here to help you start your journey with BrightXLearn.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONTACT_INFO.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100 flex flex-col items-center text-center group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              >
                <div className={`${item.color} w-20 h-20 rounded-3xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-6 shadow-sm`}>
                  <Icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm mb-8 break-all font-medium">{item.value}</p>
                <a 
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full py-3 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center space-x-2 transition-all hover:bg-blue-600 shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>{item.cta}</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
