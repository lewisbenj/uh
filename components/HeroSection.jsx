import React from 'react';
import { Cpu, Mail } from 'lucide-react';
import LinkItem from './LinkItem.jsx';

const HeroSection = ({ data }) => (
  <header id="home" className="py-20 text-center">
    <div className="w-24 h-24 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center text-gray-900 shadow-xl shadow-green-500/80">
      <Cpu size={48} />
    </div>
    <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-2 font-mono glow-text">{data.name}</h1>
    <h2 className="text-xl md:text-2xl text-green-400 mb-6 font-semibold">{data.title}</h2>
    <p className="max-w-3xl mx-auto text-gray-400 text-lg md:text-xl italic">
      "{data.tagline}"
    </p>
    <div className="mt-8 flex justify-center space-x-4">
      <LinkItem href={`mailto:${data.contact.email}`} icon={Mail} label="Email" />
      <LinkItem href={`https://${data.contact.linkedin}`} iconUrl="https://simpleicons.org/icons/linkedin.svg" label="LinkedIn" />
      <LinkItem href={`https://${data.contact.github}`} iconUrl="https://simpleicons.org/icons/github.svg" label="GitHub" />
    </div>
  </header>
);

export default HeroSection;