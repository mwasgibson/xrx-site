import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { apiConfigured, fetchBootstrap } from '../lib/api';
import { applyBootstrap, live } from '../lib/liveContent';

function snapshot(store) {
  return {
    source: store.source,
    settings: store.settings,
    productCategories: store.productCategories,
    serviceMeta: store.serviceMeta,
    serviceDetails: store.serviceDetails,
    newsArticles: store.newsArticles,
    testimonials: store.testimonials,
    partners: store.partners,
    partnerLogos: store.partnerLogos,
    teamMembers: store.teamMembers,
    milestones: store.milestones,
    faqs: store.faqs,
    pages: store.pages,
  };
}

const ContentContext = createContext({
  ready: true,
  source: 'static',
  error: null,
  ...snapshot(live),
});

export function ContentProvider({ children }) {
  const [state, setState] = useState(() => ({
    ready: !apiConfigured(),
    source: live.source,
    error: null,
    data: snapshot(live),
  }));

  useEffect(() => {
    if (!apiConfigured()) {
      setState((s) => ({ ...s, ready: true, source: 'static' }));
      return undefined;
    }

    let cancelled = false;

    (async () => {
      try {
        const payload = await fetchBootstrap();
        if (cancelled) return;
        applyBootstrap(payload);
        setState({
          ready: true,
          source: live.source,
          error: null,
          data: snapshot(live),
        });
      } catch (err) {
        if (cancelled) return;
        setState({
          ready: true,
          source: 'static',
          error: err?.message || 'CMS unavailable',
          data: snapshot(live),
        });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(
    () => ({
      ready: state.ready,
      source: state.source,
      error: state.error,
      ...state.data,
    }),
    [state],
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  return useContext(ContentContext);
}
