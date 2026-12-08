import { useEffect, useRef, useState } from 'react';

export default function LazySection({ as: Element = 'section', children, className, ...props }) {
  const sectionRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!('IntersectionObserver' in window)) {
      setLoaded(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoaded(true);
        observer.disconnect();
      }
    }, { rootMargin: '700px 0px' });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <Element ref={sectionRef} className={className} {...props} aria-busy={!loaded}>
      {loaded ? children : <div className="lazy-section-placeholder" aria-hidden="true" />}
    </Element>
  );
}
