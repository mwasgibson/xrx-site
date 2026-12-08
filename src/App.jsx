import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import CookieBanner from './components/CookieBanner';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CollectionPage from './pages/CollectionPage';
import ProductCategoryPage from './pages/ProductCategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import NewsPage from './pages/NewsPage';
import CareersPage from './pages/CareersPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import CookiesPage from './pages/CookiesPage';
import ContactPage from './pages/ContactPage';
import SupportPage from './pages/SupportPage';
import PageHero from './components/PageHero';
import LazySection from './components/LazySection';
import { Link } from 'react-router-dom';

export default function App() {
  const { pathname } = useLocation();
  const [consent, setConsent] = useState(() => {
    try {
      return localStorage.getItem('xrx-cookie-consent') || '';
    } catch {
      return '';
    }
  });

  function updateConsent(choice) {
    setConsent(choice);
    try {
      localStorage.setItem('xrx-cookie-consent', choice);
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route
          path="*"
          element={
            <main id="main">
              <PageHero title="Page not found" lead="The requested page does not exist." />
              <LazySection>
                <div className="wrap">
                  <Link className="btn" to="/">Return home</Link>
                </div>
              </LazySection>
            </main>
          }
        />
      </Routes>
      <Footer />
      <ChatWidget />
      <CookieBanner consent={consent} onUpdateConsent={updateConsent} />
    </>
  );
}
