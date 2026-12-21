import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { useContent } from '../context/ContentProvider';
import { useCopy } from '../lib/copy';
import ScrollGlow from "./ScrollGlow";
import { withBase } from '../lib/base';

function buildNav(productCategories, serviceMeta, t) {
  const productChildren = Object.entries(productCategories || {}).map(([slug, category]) => [
    category.title,
    `/products/${slug}`,
  ]);
  const serviceChildren = Object.keys(serviceMeta || {}).length
    ? Object.entries(serviceMeta).map(([slug, meta]) => [meta.title, `/services/${slug}`])
    : [
        [t("copy.header.service_e_signature", "E-Signature"), "/services/e-signature"],
        [t("copy.header.service_docushare_go", "Xerox DocuShare Go"), "/services/docushare-go"],
        [t("copy.header.service_it_support", "IT support & managed IT"), "/services/it-support"],
        [t("copy.header.service_document_management", "Document management"), "/services/document-management"],
        [t("copy.header.service_unibind", "UniBind"), "/services/unibind"],
        [t("copy.header.service_retail", "Retail & Business Centre"), "/services/retail"],
      ];
  return [
    { label: t("copy.header.nav_home", "Home"), to: "/" },
    { label: t("copy.header.nav_products", "Products"), to: "/products", children: productChildren },
    { label: t("copy.header.nav_services", "Services"), to: "/services", children: serviceChildren },
    { label: t("copy.header.nav_about", "About"), to: "/about" },
    { label: t("copy.header.nav_careers", "Careers"), to: "/careers" },
    { label: t("copy.header.nav_support", "Support"), to: "/support" },
    { label: t("copy.header.nav_news", "News"), to: "/news" },
    { label: t("copy.header.nav_contact", "Contact"), to: "/contact" },
  ];
}

function Logo() {
  return (
    <Link className="logo" to="/" aria-label="XRX Technologies home">
      <img
        src={withBase("/images/xrx-logo-dark.png")}
        alt="XRX Technologies — Smart Solutions. Focused Expertise."
        width="124"
        height="40"
      />
    </Link>
  );
}

export default function Header() {
  const { productCategories, serviceMeta } = useContent();
  const t = useCopy();
  const nav = buildNav(productCategories, serviceMeta, t);
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled((on) => {
        const y = window.scrollY;
        return on ? y > 8 : y > 24;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header
      className={scrolled ? "is-scrolled" : undefined}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        setOpenDropdown(null);
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          menuToggleRef.current?.focus();
        }
      }}
    >
      <ScrollGlow />
      <div className="wrap nav">
        <div className="nav-brand">
          <Logo />
        </div>
        <div className="nav-menu-area">
          <button
            ref={menuToggleRef}
            className="nav-toggle"
            type="button"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => {
              setMobileMenuOpen((open) => !open);
              setOpenDropdown(null);
            }}
          >
            {mobileMenuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
          <nav
            className={`nav-links${mobileMenuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Primary navigation"
          >
            {nav.map(({ label, to, children }) => {
              const active =
                to === "/" ? pathname === "/" : pathname.startsWith(to);
              if (!children) {
                return (
                  <Link
                    className={"l" + (active ? " active" : "")}
                    to={to}
                    key={to}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setOpenDropdown(null);
                    }}
                  >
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
                    if (event.pointerType === "mouse") setOpenDropdown(to);
                  }}
                  onPointerLeave={(event) => {
                    if (
                      event.pointerType === "mouse" &&
                      !event.currentTarget.contains(document.activeElement)
                    ) {
                      setOpenDropdown((current) =>
                        current === to ? null : current,
                      );
                    }
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget))
                      setOpenDropdown(null);
                  }}
                >
                  <summary
                    className={
                      "l nav-dropdown-trigger" + (active ? " active" : "")
                    }
                    onClick={(event) => {
                      event.preventDefault();
                      setOpenDropdown((current) =>
                        current === to ? null : to,
                      );
                    }}
                  >
                    {label}
                    <ChevronDown size={14} aria-hidden="true" />
                  </summary>
                  <div className="nav-menu">
                    <Link
                      to={to}
                      onClick={() => {
                        setOpenDropdown(null);
                        setMobileMenuOpen(false);
                      }}
                    >
                      {t("copy.header.all_prefix", "All")} {label.toLowerCase()}
                    </Link>
                    {children.map(([childLabel, childTo]) => (
                      <Link
                        className={pathname === childTo ? "active" : ""}
                        to={childTo}
                        key={childTo}
                        onClick={() => {
                          setOpenDropdown(null);
                          setMobileMenuOpen(false);
                        }}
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
      </div>
    </header>
  );
}
