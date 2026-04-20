import { useEffect, useRef } from 'react';

/**
 * useReveal — attaches an IntersectionObserver to a ref.
 * When the element enters the viewport, 'is-visible' is added
 * which triggers the CSS transition defined in index.css (.reveal).
 */
const useReveal = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.unobserve(el); // fire once
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
};

export default useReveal;
