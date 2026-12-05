import { geoAreas } from './geoAreas';

// `section` starts a labelled sub-group inside a dropdown; it applies to that link
// and every following link until the next `section`.
export type NavLink = { label: string; href: string; description?: string; newTab?: boolean; section?: string };
export type NavGroup = { label: string; children: NavLink[] };

export const navGroups: NavGroup[] = [
  {
    label: 'Construction Expert Witness',
    children: [
      { label: 'Overview', href: '/expert-witness#services', description: 'Our expert witness services' },
      { label: 'Construction Defect', href: '/construction-defect', description: 'Defect, code, and performance analysis' },
      { label: 'Cost & Delay Claims', href: '/cost-and-delay-claims', description: 'Cost estimates and schedule analysis' },
      ...geoAreas.map((g, i) => ({ label: g.name, href: `/expert-witness/${g.slug}`, ...(i === 0 && { section: 'By jurisdiction' }) })),
    ],
  },
  {
    label: 'Construction Services',
    children: [
      { label: 'General Contractor', href: '/general-contractor', description: 'Class “A” construction management' },
      { label: 'Engineering Design', href: '/engineering-design', description: 'Architectural, structural, and civil design' },
      { label: 'Mediation', href: '/mediation', description: 'Certified construction mediator' },
    ],
  },
  {
    label: 'About',
    children: [
      { label: 'About Dr. Hassan', href: '/about' },
      { label: 'Curriculum Vitae', href: '/cv/dr-mohamed-hassan-cv.pdf', newTab: true },
      { label: 'Insights', href: '/blog' },
    ],
  },
];
