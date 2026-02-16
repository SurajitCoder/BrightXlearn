
import React from 'react';
import { Link } from 'react-router-dom';
import { Youtube, MessageCircle, Mail, MapPin, Phone, ArrowRight, Instagram, Facebook, Twitter } from 'lucide-react';
import AnimatedLogo from './AnimatedLogo';
import { NAV_ITEMS, CLASSES } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0b45] text-white pt-24 pb-12 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -left-1/4 -top-1/4 w-1/2 h-1/2 bg-[#00a5bc] rounded-full filter blur-[120px]"></div>
        <div className="absolute -right-1/4 -bottom-1/4 w-1/2 h-1/2 bg-indigo-600 rounded-full filter blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="inline-block transform origin-left scale-90">
              <AnimatedLogo />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              BrightXLearn Academy is a premier destination for computer science education in Diamond Harbour. We empower the next generation of coders, thinkers, and innovators.
            </p>
            <div className="flex items-center space-x-4">
              <a href="https://youtube.com/@BrightXLearn" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-pink-500 hover:bg-pink-500 hover:text-white transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-blue-400 hover:bg-blue-400 hover:text-white transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://wa.me/917477753450" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-lg font-bold mb-8 flex items-center">
              <span className="w-8 h-[2px] bg-[#00a5bc] mr-3"></span>
              Navigation
            </h4>
            <ul className="grid grid-cols-1 gap-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link 
                    to={item.path} 
                    className="text-gray-400 hover:text-[#00a5bc] hover:translate-x-2 flex items-center transition-all duration-300 group"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Classes Column */}
          <div>
            <h4 className="text-lg font-bold mb-8 flex items-center">
              <span className="w-8 h-[2px] bg-[#00a5bc] mr-3"></span>
              Explore Classes
            </h4>
            <ul className="grid grid-cols-2 gap-4">
              {CLASSES.map((cls) => (
                <li key={cls.id}>
                  <Link 
                    to={`/class/${cls.id}`} 
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {cls.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="text-lg font-bold mb-8 flex items-center">
              <span className="w-8 h-[2px] bg-[#00a5bc] mr-3"></span>
              Contact Info
            </h4>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#00a5bc]/10 flex items-center justify-center text-[#00a5bc] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <p className="text-gray-400 text-sm">
                  Diamond Harbour, Ward No. 4, West Bengal, 743331
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#00a5bc]/10 flex items-center justify-center text-[#00a5bc] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <p className="text-gray-400 text-sm font-bold">+91 7477753450</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-[#00a5bc]/10 flex items-center justify-center text-[#00a5bc] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <p className="text-gray-400 text-sm break-all">brightxlearn@gmail.com</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
           <p className="mb-4 md:mb-0">© {currentYear} BrightXLearn Academy. Crafted with passion for future engineers.</p>
           <div className="flex space-x-8">
             <a href="#" className="hover:text-[#00a5bc] transition-colors uppercase tracking-widest font-bold">Privacy Policy</a>
             <a href="#" className="hover:text-[#00a5bc] transition-colors uppercase tracking-widest font-bold">Terms</a>
             <a href="#" className="hover:text-[#00a5bc] transition-colors uppercase tracking-widest font-bold">Cookies</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
