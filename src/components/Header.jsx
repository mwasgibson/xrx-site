import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { productCategories } from "../data/catalog";
import ScrollGlow from "./ScrollGlow";

const nav = [
  { label: "Home", to: "/" },
  {
    label: "Products",
    to: "/products",
    children: Object.entries(productCategories).map(([slug, category]) => [
      category.title,
      `/products/${slug}`,
    ]),
  },
  {
    label: "Services",
    to: "/services",
    children: [
      ["E-Signature", "/services/e-signature"],
      ["Xerox DocuShare Go", "/services/docushare-go"],
      ["IT support & managed IT", "/services/it-support"],
      ["Document management", "/services/document-management"],
      ["UniBind", "/services/unibind"],
      ["Retail & Business Centre", "/services/retail"],
    ],
  },
  { label: "About", to: "/about" },
  { label: "Careers", to: "/careers" },
  { label: "Support", to: "/support" },
  { label: "News", to: "/news" },
  { label: "Contact", to: "/contact" },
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
                      All {label.toLowerCase()}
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
