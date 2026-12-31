import generateStylesheetObject from '@/common/generateStylesheetsObject';

// Tab icons and template stylesheets, shared by every page.
const siteIcons = {
  icon: '/assets/imgs/logo-k.svg',
  shortcut: '/assets/imgs/favicon.ico',
  other: generateStylesheetObject([
    '/assets/css/plugins.css',
    '/assets/css/style.css',
    'https://fonts.googleapis.com/css?family=Poppins:100,200,300,400,500,600,700,800,900&display=swap',
    'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700&display=swap',
  ]),
};

export default siteIcons;
