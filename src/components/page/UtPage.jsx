import { useRef } from 'react';
import { useScrollMotion } from '../../lib/motion';

/** Root for an inner page: applies the Urban Tadka design scope and the scroll-reveal system. */
export default function UtPage({ children, className = '' }) {
  const rootRef = useRef(null);
  useScrollMotion(rootRef);
  return (
    <div ref={rootRef} className={`ut bg-ut-paper text-ut-ink overflow-x-clip ${className}`}>
      {children}
    </div>
  );
}
