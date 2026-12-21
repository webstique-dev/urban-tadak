import { useReveal } from '../hooks/useReveal';

const DIRECTION_CLASS = {
  up: 'reveal-up',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
};

export default function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) {
  const { ref, visible } = useReveal();
  const dirClass = DIRECTION_CLASS[direction] || 'reveal-up';

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${dirClass} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
