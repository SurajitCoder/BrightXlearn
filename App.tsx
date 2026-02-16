
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import WhySection from './components/WhySection';
import ExploreSection from './components/ExploreSection';
import ClassDetail from './components/ClassDetail';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import EventSection from './components/EventSection';
import Footer from './components/Footer';

// New Pages
import ProjectPage from './components/ProjectPage';
import ProjectDashboard from './components/ProjectDashboard';
import GalleryPage from './components/GalleryPage';
import ChallengesPage from './components/ChallengesPage';
import CodingPage from './components/CodingPage';
import ContactPage from './components/ContactPage';

const HomePage: React.FC = () => {
  return (
    <main className="animate-in fade-in duration-700">
      <Hero />
      <WhySection />
      <ExploreSection />
      <GallerySection />
      <EventSection />
      <TestimonialsSection />
      <ContactSection />
      
      {/* Simple CTA before Footer */}
      <div className="bg-[#00a5bc] py-24 overflow-hidden relative">
        {/* Background blobs for flair */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <h2 className="text-4xl md:text-5xl font-black font-poppins text-white mb-8">Ready to Start Your Coding Journey?</h2>
          <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto font-medium">
            Join hundreds of students in Diamond Harbour who are mastering the skills of the future.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="px-10 py-5 bg-[#0b0b45] hover:bg-black text-white rounded-[2rem] font-black text-lg transition-all hover:-translate-y-1 shadow-2xl">
              Book a Free Demo
            </button>
            <a href="#/contact" className="px-10 py-5 bg-white/20 hover:bg-white/30 text-white rounded-[2rem] font-black text-lg backdrop-blur-md transition-all text-center border border-white/30">
              Enquire Now
            </a>
          </div>
        </div>
      </div>
    </main>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/class/:id" element={<ClassDetail />} />
            <Route path="/projects" element={<ProjectPage />} />
            <Route path="/projects/:id" element={<ProjectDashboard />} />
            <Route path="/coding" element={<CodingPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/challenges" element={<ChallengesPage />} />
            <Route path="/explore" element={<ExploreSection />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
