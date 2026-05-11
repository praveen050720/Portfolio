import { useIntersect } from '../hooks/useIntersect';

/**
 * Wraps children in a fade+slide-up reveal on scroll.
 * @param {{ children, className, delay, style }} props
 */
export default function AnimatedSection({ children, className = '', delay = 0, style = {} }) {
  const [ref, visible] = useIntersect();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
