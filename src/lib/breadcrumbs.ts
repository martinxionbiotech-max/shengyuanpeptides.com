// Auto BreadcrumbList for static pages that do not ship their own breadcrumb JSON-LD.
// Knowledge-base articles and product pages pass an explicit BreadcrumbList already.

export const BREADCRUMB_LABELS: Record<string, string> = {
  '/about/': 'About Us',
  '/coa/': 'Certificates of Analysis (COA)',
  '/contact/': 'Contact Us',
  '/cookie-policy/': 'Cookie Policy',
  '/custom-peptide-synthesis/': 'Custom Peptide Synthesis',
  '/faq/': 'Frequently Asked Questions',
  '/gh-axis-peptides/': 'GH Axis Peptides',
  '/healing-and-recovery/': 'Healing & Recovery Peptides',
  '/oem/': 'OEM & Private Label',
  '/privacy-policy/': 'Privacy Policy',
  '/quality/': 'Quality Control',
  '/refund/': 'Refund Policy',
  '/research-use-disclaimer/': 'Research Use Disclaimer',
  '/shipping/': 'Shipping Policy',
  '/terms/': 'Terms & Conditions',
  '/products/': 'Research Peptide Catalog',
  '/knowledge-base/': 'Knowledge Base',
  '/accessibility/': 'Accessibility Statement',
  '/compliance/': 'Compliance & Declarations',
};

export function autoBreadcrumb(pathname: string, title: string) {
  const p = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (p === '/') return null;
  const label = BREADCRUMB_LABELS[p] ?? title;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://shengyuanpeptides.com/' },
      { '@type': 'ListItem', position: 2, name: label, item: `https://shengyuanpeptides.com${p}` },
    ],
  };
}
