import React from 'react';

const UsersConsultIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2 20v-1a6 6 0 0112 0v1M16 14h6M19 11v6" />
  </svg>
);

export default UsersConsultIcon;



