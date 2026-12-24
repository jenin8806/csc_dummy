export const pageTitles = {
  '/': 'Cyber Security Club ITNU',
  '/what-we-do': 'What We Do',
  '/about': 'About',
  '/events': 'Events',
  '/events/past': 'Past Events',
  '/events/hackverse-3/gallery': 'Hackverse Episode 3 Gallery',
  '/events/hackverse-2/gallery': 'Hackverse Episode 2 Gallery',
  '/events/hackverse-1/gallery': 'Hackverse Episode 1 Gallery',
  '/events/devsecops/gallery': 'DevSecOps Gallery',
  '/gallery': 'Gallery',
  '/team': 'Our Team',
  '/achievements': 'Achievements',
  '/faq': 'FAQ',
  '/contact': 'Contact'
};

export function documentTitle(path) {
  if (path === '/') return pageTitles['/'];
  return (pageTitles[path] || 'Page not found') + ' | ' + pageTitles['/'];
}
