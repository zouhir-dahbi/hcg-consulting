// Single source of truth for site-wide branding and contact details.
export const site = {
  name: 'Hassan Consulting Group',
  legalName: 'Hassan Consulting Group LLC',
  shortName: 'HCG',
  tagline: 'Construction Expert Witness · Disputes & Defects',
  person: {
    name: 'Mohamed E. Hassan, PhD, P.E.',
    title: 'Principal · Construction Expert Witness',
  },
  phoneDisplay: '(703) 898-0204',
  phoneHref: 'tel:+17038980204',
  // Same address the legacy site (hcgconstructiondisputes.com) published. The contact form
  // delivers to it as well (see `formEndpoint`).
  email: 'mehassan54@gmail.com',
  emailHref: 'mailto:mehassan54@gmail.com',
  // Contact-form relay (FormSubmit). The address in the URL receives every inquiry; the first
  // submission e-mails that address a one-time activation link. Override at build time with
  // PUBLIC_FORM_ENDPOINT (for example a Cloudflare Worker).
  formEndpoint: 'https://formsubmit.co/ajax/mehassan54@gmail.com',
  address: {
    line1: '4207 Stepney Drive',
    line2: 'Gainesville, VA 20155',
    locality: 'Gainesville',
    region: 'VA',
    postalCode: '20155',
    mapsHref: 'https://www.google.com/maps/search/?api=1&query=4207+Stepney+Drive,+Gainesville+VA+20155',
  },
  hours: [
    ['Monday – Friday', '8:00 AM – 6:00 PM'],
    ['Saturday & Sunday', 'By appointment'],
  ] as [string, string][],
  serviceRegion: 'Virginia · Maryland · Washington, D.C. · West Virginia · Delaware',
};

// Social profiles, shown in the footer and on the contact page. Leave `url` empty to show a
// non-clickable "coming soon" placeholder; paste the profile URL to make the icon a live link
// (live URLs are also added to the structured data as `sameAs`).
export type SocialNetwork = 'Facebook' | 'Instagram' | 'Yelp';
export const social: { name: SocialNetwork; url: string }[] = [
  { name: 'Facebook', url: '' },
  { name: 'Instagram', url: '' },
  { name: 'Yelp', url: '' },
];
