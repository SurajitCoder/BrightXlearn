
import React from 'react';
import { CONTACT_INFO } from '../constants';
import { MapPin, Clock, Headset } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section - Kept narrow for readability */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-[#00a5bc] font-bold uppercase tracking-[0.3em] text-sm">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-[#0b0b45] font-poppins mt-4 mb-8">
            We're here to help you <span className="text-[#00a5bc]">grow.</span>
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Whether you're a curious student or a supportive parent, feel free to reach out to us. 
            We're dedicated to providing the best computer science education in Diamond Harbour.
          </p>
        </div>
          
        {/* Main Info Cards Section - Expanded width */}
        <div className="max-w-6xl mx-auto mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-12 rounded-[3.5rem] shadow-xl shadow-cyan-100/20 border border-gray-100 flex flex-col items-center text-center group transition-all hover:-translate-y-2">
              <div className="w-20 h-20 bg-cyan-50 rounded-3xl flex items-center justify-center text-[#00a5bc] group-hover:scale-110 transition-transform mb-8 shadow-sm">
                <MapPin className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#0b0b45] mb-4">Our Location</h3>
              <p className="text-gray-500 text-base leading-relaxed">
                Diamond Harbour, Ward No. 4, 743331<br />
                Near Bhagabanpur Sporting Club
              </p>
            </div>

            <div className="bg-white p-12 rounded-[3.5rem] shadow-xl shadow-emerald-100/20 border border-gray-100 flex flex-col items-center text-center group transition-all hover:-translate-y-2">
              <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform mb-8 shadow-sm">
                <Clock className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#0b0b45] mb-4">Class Timings</h3>
              <p className="text-gray-500 text-base leading-relaxed">
                Mon - Fri: 4:00 PM to 10:00 PM<br />
                Sat: 7:00 AM to 10:00 PM<br />
                Sun: 7:00 AM to 10:00 PM
              </p>
            </div>

            <div className="bg-white p-12 rounded-[3.5rem] shadow-xl shadow-indigo-100/20 border border-gray-100 flex flex-col items-center text-center group transition-all hover:-translate-y-2">
              <div className="w-20 h-20 bg-[#0b0b45]/5 rounded-3xl flex items-center justify-center text-[#0b0b45] group-hover:scale-110 transition-transform mb-8 shadow-sm">
                <Headset className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#0b0b45] mb-4">Support 24/7</h3>
              <p className="text-gray-500 text-base leading-relaxed">
                WhatsApp: +91 7477753450<br />
                Email: brightxlearn@gmail.com
              </p>
            </div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="pt-20 border-t border-gray-200">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0b0b45]">Direct Contact Methods</h2>
            <p className="text-gray-500 mt-2">Click any card to connect with us instantly.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONTACT_INFO.map((item, idx) => {
              const Icon = item.icon;
              const iconBg = item.color.includes('blue') ? 'bg-cyan-50 text-[#00a5bc]' : item.color;
              return (
                <a 
                  key={idx}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100 flex flex-col items-center text-center group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
                >
                  <div className={`${iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 shadow-sm`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0b0b45] mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 break-all font-medium">{item.value}</p>
                  <span className="text-[#00a5bc] font-black text-[10px] uppercase tracking-[0.2em] group-hover:underline">{item.cta}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
