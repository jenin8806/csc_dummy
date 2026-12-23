export const pageTitles = {
  '/': 'Cyber Security Club ITNU',
  '/what-we-do': 'What We Do',
  '/about': 'About',
  '/events': 'Events',
  '/events/past': 'Past Events',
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
