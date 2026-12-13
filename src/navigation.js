// Page sections in order. A nav item can cover several sections.
export const sectionIds = [
  'about',
  'research',
  'research-project',
  'publications',
  'teaching',
  'projects',
  'contact',
]

export const navItems = [
  { label: 'About', href: '#about', sections: ['about'] },
  { label: 'Research', href: '#research', sections: ['research', 'research-project'] },
  { label: 'Publications', href: '#publications', sections: ['publications'] },
  { label: 'Teaching', href: '#teaching', sections: ['teaching'] },
  { label: 'Projects', href: '#projects', sections: ['projects'] },
  { label: 'Contact', href: '#contact', sections: ['contact'] },
]

export const profileLinks = {
  cv: '/cv.pdf',
  email: 'mailto:b.mouri@aui.ma',
  github: 'https://github.com/bashirmouri',
  linkedin: 'https://www.linkedin.com/in/bashir-mouri',
}
