import React from 'react';

const LinkItem = ({ href, icon: Icon, iconUrl, label }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" 
     className="flex items-center space-x-2 text-white transition duration-300 transform hover:text-green-400 hover:scale-105 p-2 rounded-lg hover:bg-gray-800/50">
    {Icon && <Icon size={20} />}
    {iconUrl && <img src={iconUrl} alt={label} className="w-5 h-5 filter invert" />}
    <span>{label}</span>
  </a>
);

export default LinkItem;