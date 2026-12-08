import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import SupportPage from './SupportPage';
import LazySection from './components/LazySection';
import { SlideToConfirm } from './components/SlideToConfirm';
import { newsArticles } from './data/articles';
import {
  milestones,
  partners,
  partnerLogos,
  productCategories,
  teamMembers,
  testimonials,
} from './data/catalog';

const nav = [
  { label: 'Home', to: '/' },
  {
    label: 'Products',
    to: '/products',
    children: Object.entries(productCategories).map(([slug, category]) => [
      category.title,
      `/products/${slug}`,
    ]),
  },
  {
    label: 'Services',
    to: '/services',
    children: [
      ['E-Signature', '/services/e-signature'],
      ['Xerox DocuShare Go', '/services/docushare-go'],
      ['IT support & managed IT', '/services/it-support'],
      ['Document management', '/services/document-management'],
      ['UniBind', '/services/unibind'],
      ['Retail & Business Centre', '/services/retail'],
    ],
  },
  { label: 'About', to: '/about' },
  { label: 'Careers', to: '/careers' },
  { label: 'Support', to: '/support' },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' },
];

function Logo() {
  return <Link className="logo" to="/" aria-label="XRX Technologies home"><img src="/images/xrx-logo-dark.png" alt="" /></Link>;
}

function saveTopic(topic) {
  try { sessionStorage.setItem('xrx-topic', topic); } catch {}
}

function Header() {
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  return (
    <header>
      <div className="wrap nav">
        <Logo />
        <nav className="nav-links" aria-label="Primary navigation">
          {nav.map(({ label, to, children }) => {
            const active = to === '/' ? pathname === '/' : pathname.startsWith(to);
            if (!children) {
              return <Link className={'l' + (active ? ' active' : '')} to={to} key={to}>{label}</Link>;
            }
            return (
              <details
                className="nav-dropdown"
                key={to}
                open={openDropdown === to}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setOpenDropdown(to);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) {
                    setOpenDropdown((current) => current === to ? null : current);
                  }
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null);
                }}
              >
                <summary
                  className={'l nav-dropdown-trigger' + (active ? ' active' : '')}
                  onClick={(event) => {
                    event.preventDefault();
                    setOpenDropdown((current) => current === to ? null : to);
                  }}
                >
                  {label}<ChevronDown size={14} aria-hidden="true" />
                </summary>
                <div className="nav-menu">
                  <Link to={to} onClick={() => setOpenDropdown(null)}>All {label.toLowerCase()}</Link>
                  {children.map(([childLabel, childTo]) => (
                    <Link
                      className={pathname === childTo ? 'active' : ''}
                      to={childTo}
                      key={childTo}
                      onClick={() => setOpenDropdown(null)}
                    >
                      {childLabel}
                    </Link>
                  ))}
                </div>
              </details>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <LazySection as="div" className="wrap">
        <div className="foot-grid">
          <div>
            <div className="logo footer-logo" style={{ marginBottom: 12 }}>
              <img src="/images/xrx-logo-dark.png" alt="XRX Technologies — Smart Solutions. Focused Expertise." loading="lazy" decoding="async" />
            </div>
            <p>Smart Solutions. Focused Expertise.</p>
            <p style={{ marginTop: 10 }}>Xerox printers, genuine supplies, document solutions and IT support from Westlands, Nairobi.</p>
          </div>
          <div>
            <h4>Quick links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About XRX</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/support">Support</Link>
            <Link to="/news">News &amp; insights</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>Products</h4>
            <Link to="/products/printers">Printers &amp; MFPs</Link>
            <Link to="/products/toners">Genuine toners</Link>
            <Link to="/products/equipment">Equipment &amp; accessories</Link>
            <Link to="/contact">Request a quote</Link>
          </div>
          <div>
            <h4>Services</h4>
            <Link to="/services/e-signature">E-Signature</Link>
            <Link to="/services/docushare-go">DocuShare Go</Link>
            <Link to="/services/it-support">IT support</Link>
            <Link to="/services/unibind">UniBind</Link>
            <Link to="/services/retail">Retail services</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <p>Centenary House, 2nd Floor<br />Ring Road, Westlands, Nairobi</p>
            <a href="tel:+254204211000">+254 (20) 4211 000</a>
            <a href="tel:+254768608806">+254 768 608 806</a>
            <a href="mailto:info@xrxtechnologies.co.ke">info@xrxtechnologies.co.ke</a>
            <nav className="social-links" aria-label="XRX social networks">
              <a href="https://www.facebook.com/search/top/?q=XRX%20Technologies%20Limited" target="_blank" rel="noopener noreferrer" aria-label="XRX Technologies on Facebook" title="Facebook"><span className="social-glyph social-facebook" aria-hidden="true">f</span></a>
              <a href="https://x.com/xrxtechnologies" target="_blank" rel="noopener noreferrer" aria-label="XRX Technologies on X" title="X"><span className="social-x-mark" aria-hidden="true">X</span></a>
              <a href="https://www.instagram.com/xrxtechnologiesltd/" target="_blank" rel="noopener noreferrer" aria-label="XRX Technologies on Instagram" title="Instagram"><svg className="social-instagram" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" /></svg></a>
              <a href="https://www.linkedin.com/search/results/companies/?keywords=XRX%20Technologies" target="_blank" rel="noopener noreferrer" aria-label="XRX Technologies on LinkedIn" title="LinkedIn"><span className="social-glyph social-linkedin" aria-hidden="true">in</span></a>
            </nav>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 XRX Technologies Limited. All rights reserved.</span>
          <span className="foot-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </span>
        </div>
      </LazySection>
    </footer>
  );
}

function answerQuestion(question) {
  const query = question.toLowerCase();
  if (/(hello|hi|hey)/.test(query)) return 'Hello! I can help with products, quotes, technical support, and our office location.';
  if (/(quote|price|pricing|cost|buy|purchase)/.test(query)) return 'To request a quote, use the Contact page form. Include the product or service and any relevant model or quantity.';
  if (/(toner|cartridge|printer|machine|product|model)/.test(query)) return 'XRX supplies Xerox printers and multifunction machines, genuine toners, and printing equipment. Share your machine model through the Contact page.';
  if (/(support|repair|technical|warranty|error|problem|issue)/.test(query)) return 'For technical help, visit Customer Support or use the Contact page. Include your machine model and a description of the issue.';
  if (/(address|location|office|map|directions)/.test(query)) return 'XRX Technologies is at Centenary House, 2nd Floor, Ring Road, Westlands, Nairobi.';
  if (/(hour|hours|open|closing|business)/.test(query)) return 'Provisional hours are Mon–Fri, 8:00 AM – 5:00 PM EAT. Please contact info@xrxtechnologies.co.ke to confirm before visiting.';
  return 'I’m an automated assistant for common website questions. Please use the Contact page or WhatsApp to reach XRX.';
}

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState(false);
  const [messages, setMessages] = useState([
    ['assistant', 'Hi! I’m XRX’s automated website assistant. I can answer common questions about products, quotes, support, and our location.'],
  ]);
  const [question, setQuestion] = useState('');
  const slideWidth = Math.max(220, Math.min(280, window.innerWidth - 80));

  function submit(event) {
    event.preventDefault();
    const text = question.trim();
    if (!text) return;
    setMessages((current) => [...current, ['visitor', text], ['assistant', answerQuestion(text)]]);
    setQuestion('');
  }

  return (
    <div className="contact-widget">
      {open && !chat && (
        <div className="contact-panel">
          <h2>How can we help?</h2>
          <SlideToConfirm
            width={slideWidth}
            onConfirm={() => window.open(
              'https://wa.me/254768608806?text=Hello%20XRX%20Technologies%2C%20I%27d%20like%20to%20enquire.',
              '_blank',
              'noopener,noreferrer',
            )}
          />
          <SlideToConfirm
            width={slideWidth}
            actionLabel="chat with the assistant"
            slideLabel="Slide to chat"
            onConfirm={() => window.setTimeout(() => setChat(true), 500)}
          />
        </div>
      )}
      {open && chat && (
        <section className="chatbot-panel" aria-label="XRX automated website assistant">
          <div className="chatbot-header">
            <h2>XRX website assistant</h2>
            <button className="chatbot-back" type="button" onClick={() => setChat(false)}>Back</button>
          </div>
          <div className="chatbot-messages" role="log" aria-live="polite">
            {messages.map(([sender, text], index) => <p className={'chat-message ' + sender} key={index}>{text}</p>)}
          </div>
          <form className="chatbot-form" onSubmit={submit}>
            <input value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={400} placeholder="Ask a question" aria-label="Ask the XRX website assistant a question" required />
            <button type="submit">Send</button>
          </form>
        </section>
      )}
      <button className="contact-launcher" type="button" aria-expanded={open} aria-label={open ? 'Close chat options' : 'Choose WhatsApp or the XRX chatbot'} onClick={() => setOpen((value) => !value)}>Chat</button>
    </div>
  );
}

function PageHero({ title, lead }) {
  return (
    <div className="page-hero">
      <div className="wrap page-hero-inner">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </div>
  );
}

function HeroImage() {
  return (
    <div className="hero-art">
      <img
        src="/images/products/altalink-b8100-bg2.jpg"
        alt="Xerox AltaLink multifunction printer in an office"
        fetchPriority="high"
      />
    </div>
  );
}

function HomePage() {
  return (
    <main id="main">
      <div className="hero">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <h1>Office printing and documents that just work.</h1>
            <p className="lead">Xerox printers, genuine toners, document management, E-Signature and IT support for Kenyan businesses — backed by people who know the machines.</p>
            <div className="cta">
              <Link className="btn" to="/contact" onClick={() => saveTopic('')}>Request a Quote</Link>
              <a className="btn ghost" href="https://wa.me/254768608806?text=Hello%20XRX%20Technologies%2C%20I%27d%20like%20to%20enquire." rel="noopener">Chat on WhatsApp</a>
            </div>
          </div>
          <HeroImage />
        </div>
      </div>

      <LazySection className="alt"><div className="wrap">
        <h2>Products</h2>
        <p className="sub">Printers, supplies and equipment for offices of every size.</p>
        <div className="grid feature-grid">
          <Card title="Xerox printers & multifunction machines" text="Colour and black-and-white devices for print, copy, scan and fax." to="/products/printers" link="Explore Xerox printers and MFPs" />
          <Card title="Genuine Xerox toners" text="Original toner and drum supplies that protect print quality." to="/products/toners" link="Explore genuine Xerox toners" />
          <Card title="Printing equipment & accessories" text="Finishing, binding and maintenance items for your workflow." to="/products/equipment" link="Explore printing equipment" />
        </div>
      </div></LazySection>

      <LazySection><div className="wrap">
        <h2>Services</h2>
        <p className="sub">Practical services that cover paperwork and the technology behind it.</p>
        <div className="grid feature-grid">
          <Card title="E-Signature" text="Send, sign and store agreements digitally." to="/services/e-signature" link="Explore E-Signature solutions" />
          <Card title="Xerox DocuShare Go" text="Cloud document management that keeps files organised." to="/services/docushare-go" link="Explore Xerox DocuShare Go" />
          <Card title="IT support & managed IT" text="Responsive support and proactive monitoring." to="/services/it-support" link="Explore IT support services" />
        </div>
        <p style={{ marginTop: 24 }}><Link className="btn sm" to="/services">View all services</Link></p>
      </div></LazySection>

      <LazySection className="alt"><div className="wrap">
        <div className="prose">
          <h2>Built for Kenyan workplaces</h2>
          <p>XRX Technologies Limited partners with organisations in Nairobi and across Kenya to supply Xerox devices, genuine consumables, document workflows and responsive IT support.</p>
          <p><Link className="btn sm" to="/about">Learn about XRX</Link></p>
        </div>
      </div></LazySection>

      <LazySection className="partner-section"><div className="wrap">
        <h2>Technology &amp; brand partners</h2>
        <div className="marquee partner-marquee">
          <div className="marquee-track">
            {[false, true].map((duplicate) => (
              <ul className="marquee-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
                {partnerLogos.map(([name, src]) => (
                  <li className="partner-logo" key={name}>
                    <img src={src} alt={duplicate ? '' : name} loading="lazy" decoding="async" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div></LazySection>

      <LazySection><div className="wrap">
        <h2>What clients say <span className="badge-note">Placeholders</span></h2>
        <p className="sub">Sample client feedback pending approved quotes and case studies from XRX.</p>
        <div className="marquee testimonial-marquee">
          <div className="marquee-track">
            {[false, true].map((duplicate) => (
              <div className="marquee-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
                {testimonials.map((item) => (
                  <blockquote className="quote-card" key={item.who}>
                    <p>“{item.quote}”</p>
                    <footer className="who">— {item.who}</footer>
                  </blockquote>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div></LazySection>

      <LazySection className="band">
        <div className="wrap band-layout">
          <div>
            <h2>Need pricing or a device recommendation?</h2>
            <p>Share your print volume, machine model or document workflow challenge and our team will prepare a tailored quote.</p>
          </div>
          <div className="cta">
            <Link className="btn band-request" to="/contact" onClick={() => saveTopic('Request a quote')}>
              Request a Quote<ArrowRight className="band-request-arrow" size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </LazySection>
    </main>
  );
}

function Card({ title, text, to, link, headingLevel = 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return <article className="card"><Heading className="card-title">{title}</Heading><p>{text}</p><Link className="go" to={to}>{link}</Link></article>;
}

function AboutPage() {
  return (
    <main id="main">
      <PageHero title="About XRX Technologies" lead="Smart Solutions. Focused Expertise. Helping Kenyan organisations print, manage and sign documents with less friction." />
      <LazySection><div className="wrap about">
        <div className="prose">
          <h2>Who we are</h2>
          <p>XRX Technologies Limited is a Nairobi-based technology partner focused on office printing, document management and IT support.</p>
          <p>We recommend the right equipment, keep supplies genuine, and stay available when something needs fixing or improving.</p>
          <h3>Vision, Mission &amp; Values <span className="badge-note">Placeholder</span></h3>
          <p><strong>Vision:</strong> To be the trusted workplace printing and document technology partner for organisations across the region.</p>
          <p><strong>Mission:</strong> Deliver dependable hardware, genuine supplies, modern digital workflows and responsive local support.</p>
        </div>
        <ul className="facts">
          <li><b>Based in Westlands, Nairobi</b>Centenary House, 2nd Floor, Ring Road</li>
          <li><b>Office printing</b>Xerox printers, multifunction devices and supplies</li>
          <li><b>Document solutions</b>E-Signature, DocuShare Go and UniBind</li>
          <li><b>IT services</b>IT support and managed IT</li>
        </ul>
      </div></LazySection>

      <LazySection className="alt"><div className="wrap">
        <h2>Our journey &amp; focus areas <span className="badge-note">Placeholder</span></h2>
        <div className="grid">
          {milestones.map(([title, text]) => (
            <article className="card" key={title}><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div></LazySection>

      <LazySection><div className="wrap">
        <h2>Our team <span className="badge-note">Placeholders</span></h2>
        <p className="sub">Team profiles and photos will be updated once confirmed by XRX.</p>
        <div className="grid">
          {teamMembers.map(([role, bio]) => (
            <article className="card" key={role}><h3>{role}</h3><p>{bio}</p></article>
          ))}
        </div>
      </div></LazySection>

      <LazySection className="alt"><div className="wrap">
        <h2>Certifications &amp; partnerships <span className="badge-note">Pending XRX confirmation</span></h2>
        <p className="sub">Each partner relationship and official URL will be verified before launch.</p>
        <div className="partner-grid">
          {partners.map(([name, role]) => (
            <div className="partner-badge" key={name}><b>{name}</b><span>{role}</span></div>
          ))}
        </div>
      </div></LazySection>
    </main>
  );
}

function CollectionPage({ kind }) {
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
  return <main id="main"><PageHero title={title} lead={lead} /><LazySection><div className="wrap"><div className="grid">{items.map((item) => <Card title={item[0]} text={item[1]} to={item[2]} link={item[3]} headingLevel={2} key={item[0]} />)}</div></div></LazySection></main>;
}

function ProductCategoryPage() {
  const { category } = useParams();
  const data = productCategories[category];
  if (!data) {
    return (
      <main id="main">
        <PageHero title="Category not found" lead="The requested product category does not exist." />
        <LazySection><div className="wrap"><Link className="btn" to="/products">Browse products</Link></div></LazySection>
      </main>
    );
  }
  return (
    <main id="main">
      <PageHero title={data.title} lead={data.lead} />
      <LazySection><div className="wrap">
        <div className="grid">
          {data.items.map((item) => (
            <article className="card product-card" key={item.slug}>
              <div className={'product-thumb' + (item.image ? ' has-image' : '')}>
                {item.image ? (
                  <>
                    <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
                    <span className="product-image-note">Representative image</span>
                  </>
                ) : <span>Image pending XRX media</span>}
              </div>
              <div className="part-no">{item.partNumber}</div>
              <h2>{item.name}</h2>
              <p>{item.summary}</p>
              <ul className="spec-list">
                {item.specs.slice(0, 2).map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}
              </ul>
              <div className="cta" style={{ marginTop: 'auto' }}>
                <Link className="btn sm" to="/contact" onClick={() => saveTopic(`${data.topic} — ${item.name} (${item.partNumber})`)}>Request a Quote</Link>
                <Link className="go" style={{ alignSelf: 'center' }} to={`/products/${category}/${item.slug}`}>View specs</Link>
              </div>
            </article>
          ))}
        </div>
      </div></LazySection>
    </main>
  );
}

function ProductDetailPage() {
  const { category, slug } = useParams();
  const data = productCategories[category];
  const item = data?.items.find((entry) => entry.slug === slug);
  if (!data || !item) {
    return (
      <main id="main">
        <PageHero title="Product not found" lead="The requested product could not be found." />
        <LazySection><div className="wrap"><Link className="btn" to="/products">All products</Link></div></LazySection>
      </main>
    );
  }
  return (
    <main id="main">
      <PageHero title={item.name} lead={`${item.partNumber} — Quote-based availability for Kenyan workplaces.`} />
      <LazySection><div className="wrap about">
        <div className={'product-thumb large' + (item.image ? ' has-image' : '')}>
          {item.image ? (
            <>
              <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
              <span className="product-image-note">Representative image</span>
            </>
          ) : <span>Product photo pending XRX media</span>}
        </div>
        <div className="prose">
          <h2>Overview</h2>
          <p>{item.summary}</p>
          <h3>Key specifications <span className="badge-note">Sample placeholder</span></h3>
          <ul className="facts" style={{ marginBottom: 24 }}>
            {item.specs.map(([k, v]) => <li key={k}><b>{k}</b>{v}</li>)}
          </ul>
          <div className="cta">
            <Link className="btn" to="/contact" onClick={() => saveTopic(`${data.topic} — ${item.name} (${item.partNumber})`)}>Request a Quote</Link>
            <Link className="btn ghost" style={{ color: 'var(--ink)', borderColor: 'var(--ink)' }} to={`/products/${category}`}>Back to {data.title}</Link>
          </div>
        </div>
      </div></LazySection>
    </main>
  );
}

function DetailPage({ title, lead, paragraphs, topic }) {
  return <main id="main"><PageHero title={title} lead={lead} /><LazySection><div className="wrap prose">{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}<p style={{ marginTop: 28 }}><Link className="btn" to="/contact" onClick={() => saveTopic(topic)}>Ask about {title}</Link></p></div></LazySection></main>;
}

const serviceDetails = {
  'e-signature': ['E-Signature helps your organisation complete contracts, approvals and forms without printing or scanning.', 'We help you choose and implement a solution that fits how your teams work.', 'Who it’s for: Teams collecting signatures on contracts, HR forms or internal approvals.'],
  'docushare-go': ['DocuShare Go helps teams store and find business documents without shared drives or email attachments.', 'We help you understand whether it fits your needs and how to get started.', 'Who it’s for: Organisations wanting a simpler, cloud-based way to manage documents.'],
  'it-support': ['XRX provides IT support and managed services that complement our printing and document solutions.', 'Whether you need help with a specific issue or ongoing support, we can discuss the right setup.', 'Who it’s for: Offices that want reliable day-to-day support without a large internal IT team.'],
  unibind: ['UniBind systems help you produce secure, tidy bound documents in-house.', 'XRX can advise on machines, covers and accessories to match your volume and desired finish.', 'Who it’s for: Offices that regularly produce reports, proposals and presentations.'],
  retail: ['Our retail and business centre services support individuals and teams that need quality printing or document finishing.', 'Ask us about availability, turnaround and the types of jobs we can handle.', 'Who it’s for: Small businesses and teams needing quick-turnaround document services.'],
  'document-management': ['XRX offers document management services, including Xerox DocuShare Go.', 'Contact XRX to discuss how your organisation creates, stores, finds and shares documents.'],
};

function NewsPage() {
  const [searchParams] = useSearchParams();
  const pageSize = 3;
  const pageCount = Math.ceil(newsArticles.length / pageSize);
  const requestedPage = Number(searchParams.get('page')) || 1;
  const page = Math.min(pageCount, Math.max(1, Math.floor(requestedPage)));
  const pageArticles = newsArticles.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  return (
    <main id="main">
      <PageHero title="Blog" lead="News, ideas and updates from XRX Technologies." />
      <LazySection>
        <div className="wrap news-archive">
          <div className="news-list">
            {pageArticles.map((article) => (
              <article className="news-row" key={article.slug}>
                <a className="news-image" href={articleUrl(article)} target="_blank" rel="noopener noreferrer" aria-label={`Read ${article.title}`}>
                  <img src={article.image} alt="" loading="lazy" decoding="async" />
                </a>
                <div className="news-copy">
                  <div className="news-category">{article.category}</div>
                  <h2><a href={articleUrl(article)} target="_blank" rel="noopener noreferrer">{article.title}</a></h2>
                  <p>{article.summary}</p>
                  <div className="news-meta">
                    <a href={articleUrl(article)} target="_blank" rel="noopener noreferrer">Read article <ArrowRight size={14} aria-hidden="true" /></a>
                    <time dateTime={article.date}>
                      {new Date(`${article.date}T00:00:00`).toLocaleDateString('en-KE', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </time>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <nav className="news-pagination" aria-label="Blog pages">
            {Array.from({ length: pageCount }, (_, index) => {
              const pageNumber = index + 1;
              return (
                <Link
                  key={pageNumber}
                  className={pageNumber === page ? 'current' : ''}
                  to={pageNumber === 1 ? '/news' : `/news?page=${pageNumber}`}
                  aria-current={pageNumber === page ? 'page' : undefined}
                >
                  {pageNumber}
                </Link>
              );
            })}
            {page < pageCount && <Link className="next" to={`/news?page=${page + 1}`}>Next <ArrowRight size={14} aria-hidden="true" /></Link>}
          </nav>
        </div>
      </LazySection>
    </main>
  );
}

function articleUrl(article) {
  const [year, month, day] = article.date.split('-');
  return `https://www.xrxtechnologies.co.ke/${year}/${month}/${day}/${article.slug}/`;
}

function CareersPage() {
  return <main id="main"><PageHero title="Careers" lead="Coming soon." /></main>;
}

function PrivacyPage() {
  return (
    <main id="main">
      <PageHero title="Privacy policy" lead="Draft policy aligned with the Kenya Data Protection Act (2019) — pending final legal sign-off from XRX." />
      <LazySection><div className="wrap prose">
        <h2>1. Information we collect</h2>
        <p>When you submit a quote, support or contact enquiry, we collect only the details you provide (such as your name, email address, phone number and message) to respond to your request.</p>
        <h2>2. Purpose &amp; lawful basis</h2>
        <p>Enquiry details are used strictly to prepare quotations, provide product or technical support, and follow up on your business request in accordance with the Kenya Data Protection Act, 2019.</p>
        <h2>3. Analytics &amp; cookies</h2>
        <p>See our <Link to="/cookies">Cookie Policy</Link> for details on essential storage, optional analytics, and the Google Maps embed on the Contact page.</p>
        <h2>4. Data retention &amp; your rights</h2>
        <p>You may request access to, correction of, or deletion of your personal data at any time by emailing <a href="mailto:info@xrxtechnologies.co.ke">info@xrxtechnologies.co.ke</a>.</p>
      </div></LazySection>
    </main>
  );
}

function TermsPage() {
  return (
    <main id="main">
      <PageHero title="Terms & conditions" lead="Draft website terms of use — pending final legal sign-off from XRX Technologies Limited." />
      <LazySection><div className="wrap prose">
        <h2>1. Website use</h2>
        <p>This website provides product, service and contact information for XRX Technologies Limited. Content is provided for general business enquiry purposes.</p>
        <h2>2. Quotations &amp; availability</h2>
        <p>Product specifications, part numbers and availability are subject to formal quotation and written confirmation from XRX Technologies Limited.</p>
        <h2>3. Intellectual property</h2>
        <p>XRX Technologies branding and original site content belong to XRX Technologies Limited. Third-party trademarks (such as Xerox and UniBind) belong to their respective owners.</p>
        <h2>4. Governing law</h2>
        <p>These terms are governed by the laws of Kenya. For questions, contact <a href="mailto:info@xrxtechnologies.co.ke">info@xrxtechnologies.co.ke</a>.</p>
      </div></LazySection>
    </main>
  );
}

function CookiesPage({ consent, onUpdateConsent }) {
  return (
    <main id="main">
      <PageHero title="Cookie policy" lead="Draft cookie & storage notice — pending final sign-off from XRX." />
      <LazySection><div className="wrap prose">
        <h2>1. Essential browser storage</h2>
        <p>We use browser storage strictly necessary for site functionality, such as remembering your cookie preference and passing a selected product or service to the quote form.</p>
        <h2>2. Optional analytics &amp; third-party embeds</h2>
        <p>Optional Google Analytics is currently disabled. The Google Maps embed on our Contact page loads by default, including if you choose essential-only cookies; Google may receive connection data when you view it.</p>
        <h2>3. Manage your preference</h2>
        <p>Current preference: <strong>{consent === 'accepted' ? 'All cookies accepted' : consent === 'essential' ? 'Essential only' : 'Not yet set'}</strong>.</p>
        <div className="cta">
          <button className="btn sm" type="button" onClick={() => onUpdateConsent('accepted')}>Accept all</button>
          <button className="btn ghost sm" style={{ color: 'var(--ink)', borderColor: 'var(--ink)' }} type="button" onClick={() => onUpdateConsent('essential')}>Essential only</button>
        </div>
      </div></LazySection>
    </main>
  );
}

function CookieBanner({ consent, onUpdateConsent }) {
  if (consent) return null;
  return (
    <aside className="cookie-banner" aria-label="Cookie consent">
      <p>We use essential storage for site features. Optional analytics is currently disabled; Google Maps loads on the Contact page and may receive connection data. <Link to="/cookies">Cookie Policy</Link></p>
      <div className="cookie-actions">
        <button className="btn sm" type="button" onClick={() => onUpdateConsent('accepted')}>Accept all</button>
        <button className="btn ghost sm" type="button" onClick={() => onUpdateConsent('essential')}>Essential only</button>
      </div>
    </aside>
  );
}

function ContactPage() {
  const [submittedMailto, setSubmittedMailto] = useState('');
  const [savedNote] = useState(() => {
    try { return sessionStorage.getItem('xrx-topic') || ''; } catch { return ''; }
  });
  const options = ['Request a quote', 'Xerox printers and multifunction machines', 'Genuine Xerox toners', 'Printing equipment and accessories', 'E-Signature', 'Xerox DocuShare Go', 'Document management', 'IT support', 'Technical support request', 'Warranty information', 'UniBind', 'Retail and Business Centre services', 'Something else'];
  const initialOption = options.find((opt) => savedNote.startsWith(opt)) || 'Request a quote';
  const [topic, setTopic] = useState(initialOption);
  const [defaultMsg] = useState(() => (savedNote && !options.includes(savedNote) ? `Interested in: ${savedNote}\n` : ''));
  useEffect(() => {
    try { sessionStorage.removeItem('xrx-topic'); } catch {}
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get('website')) return;
    const body = `Name: ${form.get('name')}\nEmail: ${form.get('email')}\nPhone: ${form.get('phone')}\nInterested in: ${topic}\n\n${form.get('msg')}`;
    const mailtoUrl = `mailto:info@xrxtechnologies.co.ke?subject=${encodeURIComponent('Website enquiry: ' + topic)}&body=${encodeURIComponent(body)}`;
    setSubmittedMailto(mailtoUrl);
  }

  return (
    <main id="main">
      <PageHero title="Contact us" lead="Request a quote or ask a question. We’ll respond promptly." />
      <LazySection className="alt"><div className="wrap contact">
        <div id="quote">
          <h2>Get in touch</h2>
          <p className="sub">Visit, WhatsApp, or send your enquiry using the form.</p>
          <address>
            <span><b>Address:</b> Centenary House, 2nd Floor, Ring Road, Westlands, Nairobi</span>
            <span><b>Business hours:</b> Mon–Fri, 8:00 AM – 5:00 PM EAT <span className="note">(to be confirmed)</span></span>
            <span><b>Phone:</b> <a href="tel:+254204211000">+254 (20) 4211 000</a> · <a href="tel:+254768608806">+254 768 608 806</a></span>
            <span><b>Email:</b> <a href="mailto:info@xrxtechnologies.co.ke">info@xrxtechnologies.co.ke</a></span>
          </address>
          <div className="map-embed">
            <iframe src="https://maps.google.com/maps?q=XRX%20TECHNOLOGY&t=m&z=14&output=embed&iwloc=near" title="Map showing XRX Technologies at Centenary House" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
        <form onSubmit={handleSubmit} aria-label="Contact and quote enquiry">
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Phone / WhatsApp (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
          <label>Enquiry type<select value={topic} onChange={(event) => setTopic(event.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>
          <label>Message<textarea name="msg" rows="4" required defaultValue={defaultMsg} placeholder="Machine model, quantity, or anything we should know" /></label>
          <input className="hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          {submittedMailto ? (
            <a className="btn" href={submittedMailto}>Open email to send</a>
          ) : (
            <button className="btn" type="submit">Send request</button>
          )}
        </form>
      </div></LazySection>
    </main>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const [consent, setConsent] = useState(() => {
    try { return localStorage.getItem('xrx-cookie-consent') || ''; } catch { return ''; }
  });

  function updateConsent(choice) {
    setConsent(choice);
    try { localStorage.setItem('xrx-cookie-consent', choice); } catch {}
  }

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/cookies" element={<CookiesPage consent={consent} onUpdateConsent={updateConsent} />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/the-career" element={<Navigate to="/careers" replace />} />
        <Route path="/products" element={<CollectionPage kind="products" />} />
        <Route path="/products/:category" element={<ProductCategoryPage />} />
        <Route path="/products/:category/:slug" element={<ProductDetailPage />} />
        <Route path="/services" element={<CollectionPage kind="services" />} />
        {Object.entries(serviceDetails).map(([slug, paragraphs]) => <Route key={slug} path={`/services/${slug}`} element={<DetailPage title={slug === 'e-signature' ? 'E-Signature' : slug === 'docushare-go' ? 'Xerox DocuShare Go' : slug === 'it-support' ? 'IT support & managed IT' : slug === 'document-management' ? 'Document management' : slug === 'unibind' ? 'UniBind' : 'Retail & Business Centre'} lead="Practical services for your workplace." paragraphs={paragraphs} topic={slug === 'e-signature' ? 'E-Signature' : slug === 'docushare-go' ? 'Xerox DocuShare Go' : slug === 'it-support' ? 'IT support' : slug === 'document-management' ? 'Document management' : slug === 'unibind' ? 'UniBind' : 'Retail and Business Centre services'} />} />)}
        <Route path="*" element={<main id="main"><PageHero title="Page not found" lead="The requested page does not exist." /><LazySection><div className="wrap"><Link className="btn" to="/">Return home</Link></div></LazySection></main>} />
      </Routes>
      <Footer />
      <ChatWidget />
      <CookieBanner consent={consent} onUpdateConsent={updateConsent} />
    </>
  );
}
