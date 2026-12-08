import LazySection from '../components/LazySection';
import PageHero from '../components/PageHero';
import Seo from '../components/Seo';
import Card from '../components/Card';

export default function CollectionPage({ kind }) {
  const product = kind === 'products';
  const title = product ? 'Products' : 'Services';
  const lead = product ? 'Xerox printers, genuine toners and printing equipment for offices of every size.' : 'Practical services that support how your office works every day.';
  const items = product ? [
    ['Xerox printers & multifunction machines', 'Colour and black-and-white devices for print, copy, scan and fax.', '/products/printers', 'View printers'],
    ['Genuine Xerox toners', 'Original toner and drum supplies that protect print quality.', '/products/toners', 'View toners'],
    ['Printing equipment & accessories', 'Finishing, binding and maintenance items.', '/products/equipment', 'View equipment'],
  ] : [
    ['E-Signature', 'Send, sign and store agreements digitally.', '/services/e-signature', 'Explore E-Signature'],
    ['Xerox DocuShare Go', 'Cloud document management for business files.', '/services/docushare-go', 'Explore DocuShare Go'],
    ['IT support & managed IT', 'Responsive support and proactive monitoring.', '/services/it-support', 'Explore IT support'],
    ['UniBind', 'Secure, professional document binding.', '/services/unibind', 'Explore UniBind'],
    ['Retail & Business Centre', 'Walk-in printing and business centre services.', '/services/retail', 'Explore retail services'],
    ['Document management', 'Options for organising and accessing information.', '/services/document-management', 'Explore document management'],
  ];
  return (
    <main id="main">
      <Seo title={title} description={lead} path={product ? '/products' : '/services'} />
      <PageHero title={title} lead={lead} />
      <LazySection>
        <div className="wrap">
          <div className="grid">
            {items.map((item) => (
              <Card title={item[0]} text={item[1]} to={item[2]} link={item[3]} headingLevel={2} key={item[0]} />
            ))}
          </div>
        </div>
      </LazySection>
    </main>
  );
}
