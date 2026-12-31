import React from 'react';

const languages = [
  'অসমীয়া', 'বাংলা', 'बर\u2019', 'डोगरी', 'ગુજરાતી', 'हिन्दी', 'ಕನ್ನಡ', 'کٲشُر',
  'कोंकणी', 'मैथिली', 'മലയാളം', 'মৈতৈলোন্', 'मराठी', 'नेपाली', 'ଓଡ଼ିଆ', 'ਪੰਜਾਬੀ',
  'संस्कृतम्', 'ᱥᱟᱱᱛᱟᱲᱤ', 'سنڌي', 'தமிழ்', 'తెలుగు', 'اردو',
];

// The visual side of a project card: how it works, plus measured results.
function ProjectPanel({ project }) {
  return (
    <div className="kk-panel">
      {project.languages && (
        <div className="kk-langs" aria-hidden="true">
          {languages.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      )}
      {project.steps && (
        <ol className="kk-steps">
          {project.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {project.stats && (
        <dl className="kk-stats">
          {project.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {project.note && <p className="kk-note">{project.note}</p>}
    </div>
  );
}

export default ProjectPanel;
