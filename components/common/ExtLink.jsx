import React from 'react';

// Opens other sites and PDFs in a new tab.
function ExtLink({ href, className = 'kk-link', children }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default ExtLink;
