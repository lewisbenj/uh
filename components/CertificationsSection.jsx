import React from 'react';
import { Award } from 'lucide-react';

const CertificationsSection = ({ certifications }) => (
  <section id="certs" className="py-16 border-t border-gray-700">
    <h3 className="text-3xl font-bold text-center text-green-400 mb-10">Key Certifications</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {certifications.map((cert, index) => (
        <div key={index} className="p-6 bg-gray-800 rounded-lg text-center shadow-xl border-b-4 border-green-500 hover:shadow-xl hover:shadow-green-500/50 transition duration-300 transform hover:scale-[1.02]">
          <Award size={36} className="text-green-500 mx-auto mb-3" />
          <h4 className="text-xl font-semibold text-white">{cert.name}</h4>
          <p className="text-gray-400 mt-1">{cert.org} <span className="text-sm text-green-300">({cert.date})</span></p>
        </div>
      ))}
    </div>
  </section>
);

export default CertificationsSection;