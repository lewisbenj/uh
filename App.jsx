import React, { useState } from 'react';
import { ShieldCheck, Menu } from 'lucide-react';
import portfolioData from './data/portfolioData.js';
import HeroSection from './components/HeroSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import CertificationsSection from './components/CertificationsSection.jsx';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');

  const handleScrollTo = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-green-700 selection:text-white">
      <nav className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur-sm shadow-lg border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#home" onClick={() => handleScrollTo('home')} className="flex items-center text-xl font-bold text-green-400 font-mono transition duration-300 hover:text-green-300">
              <ShieldCheck className="mr-2" />
              AN.SEC
            </a>
            <div className="flex space-x-4">
              {['home', 'about', 'skills', 'projects', 'certs'].map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => handleScrollTo(id)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition duration-200 ${
                    activeSection === id
                      ? 'bg-green-700 text-white shadow-md shadow-green-500/20'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-green-400'
                  } hidden sm:block`}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </a>
              ))}
              <div className="sm:hidden">
                <button className="text-gray-300 hover:text-green-400 p-2 rounded-md transition duration-200 hover:bg-gray-800">
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection data={portfolioData} />
        <section id="about" className="py-16 border-t border-gray-700 text-center">
          <h3 className="text-3xl font-bold text-green-400 mb-6">About Me</h3>
          <p className="text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto">
            {portfolioData.about}
          </p>
          <div className="mt-8 p-4 bg-gray-800 rounded-xl inline-block text-sm text-green-400 border border-green-700 shadow-xl font-mono">
            <span className="text-gray-500">$ </span>
            <span className="typing-terminal text-green-300">Security mindset above all</span>
          </div>
        </section>
        <SkillsSection skills={portfolioData.skills} />
        <ProjectsSection projects={portfolioData.projects} />
        <CertificationsSection certifications={portfolioData.certifications} />
      </main>

      <footer className="mt-20 py-10 bg-gray-800 border-t border-green-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-green-400 mb-4">Ready for Collaboration</h3>
          <p className="text-gray-400 mb-6">
            Have a high-security project? Feel free to reach out to discuss the safest solution.
          </p>
          <div className="flex justify-center space-x-6">
            <a href={`mailto:${portfolioData.contact.email}`} className="text-gray-300 hover:text-green-400 transition flex items-center">
              <Mail size={20} className="mr-2" />
              {portfolioData.contact.email}
            </a>
          </div>
          <p className="mt-8 text-sm text-gray-500">
            &copy; {new Date().getFullYear()} An Nguyen | White Hat Security Portfolio.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;