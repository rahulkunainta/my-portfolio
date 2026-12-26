import { useEffect, useRef } from 'react';

export default function useRevealOnView() {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) e.target.classList.add('show'); });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return ref;
}
