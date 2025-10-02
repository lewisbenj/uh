import React from 'react';

const SkillsSection = ({ skills }) => (
  <section id="skills" className="py-16 border-t border-gray-700">
    <h3 className="text-3xl font-bold text-center text-green-400 mb-10">Core Expertise</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {skills.map((skill, index) => (
        <div key={index} className="p-6 bg-gray-800 rounded-xl shadow-xl border border-gray-700 hover:border-green-500 transition duration-300 transform hover:-translate-y-1 hover:shadow-green-500/50">
          <skill.icon size={32} className="text-green-500 mb-3" />
          <h4 className="text-xl font-semibold text-white mb-2">{skill.name}</h4>
          <p className="text-gray-400 text-sm">{skill.level}</p>
        </div>
      ))}
    </div>
  </section>
);

export default SkillsSection;