import { useEffect, useRef, useState } from 'react';

export default function LazySection({ as: Element = 'section', children, className, ...props }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (revealed) return;
    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed]);

  const classes = [className, revealed ? 'lazy-section-ready' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <Element ref={ref} className={classes || undefined} {...props}>
      {children}
    </Element>
  );
}
