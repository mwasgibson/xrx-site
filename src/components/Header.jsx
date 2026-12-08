import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { productCategories } from '../data/catalog';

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
  return (
    <Link className="logo" to="/" aria-label="XRX Technologies home">
      <img
        src="/images/xrx-logo-dark.png"
        alt="XRX Technologies — Smart Solutions. Focused Expertise."
        width="124"
        height="40"
      />
    </Link>
  );
}

export default function Header() {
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
              return (
                <Link className={'l' + (active ? ' active' : '')} to={to} key={to}>
                  {label}
                </Link>
              );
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
                    setOpenDropdown((current) => (current === to ? null : current));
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
                    setOpenDropdown((current) => (current === to ? null : to));
                  }}
                >
                  {label}
                  <ChevronDown size={14} aria-hidden="true" />
                </summary>
                <div className="nav-menu">
                  <Link to={to} onClick={() => setOpenDropdown(null)}>
                    All {label.toLowerCase()}
                  </Link>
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
