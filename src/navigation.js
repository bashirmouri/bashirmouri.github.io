// Page sections in order. A nav item can cover several sections.
export const sectionIds = [
  'about',
  'news',
  'research',
  'research-project',
  'publications',
  'teaching',
  'projects',
  'contact',
]

export const navItems = [
  { label: 'About', href: '#about', sections: ['about'] },
  { label: 'News', href: '#news', sections: ['news'] },
  { label: 'Research', href: '#research', sections: ['research', 'research-project'] },
  { label: 'Publications', href: '#publications', sections: ['publications'] },
  { label: 'Teaching', href: '#teaching', sections: ['teaching'] },
  { label: 'Projects', href: '#projects', sections: ['projects'] },
  { label: 'Contact', href: '#contact', sections: ['contact'] },
]

// TODO(personal email): set to the personal address, e.g. 'name@example.com'. While it is
// null, every address on the site is the university one. Once set, the sidebar Email button
// and the internship-report line use it, and Contact lists it above the university address.
export const personalEmail = null
export const universityEmail = 'b.mouri@aui.ma'
export const primaryEmail = personalEmail ?? universityEmail

export const profileLinks = {
  cv: '/cv.pdf',
  email: `mailto:${primaryEmail}`,
  github: 'https://github.com/bashirmouri',
  linkedin: 'https://www.linkedin.com/in/bashir-mouri',
}
