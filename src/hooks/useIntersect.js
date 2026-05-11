import { useRef, useState, useEffect } from 'react';

/**
 * Returns [ref, isVisible] — fires once when element enters viewport.
 * @param {IntersectionObserverInit} options
 */
export function useIntersect(options = {}) {
  const ref     = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect(); // fire once
      }
    }, { threshold: 0.15, ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}
