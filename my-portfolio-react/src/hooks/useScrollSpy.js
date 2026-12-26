import { useEffect, useState } from 'react';

// Matches the original: nothing changes until the first scroll event.
export default function useScrollSpy() {
  const [state, setState] = useState({ y: 0, current: 'home' });
  useEffect(() => {
    const update = () => {
      let current = '';
      document.querySelectorAll('section').forEach((s) => { if (window.scrollY >= s.offsetTop - 180) current = s.id; });
      setState({ y: window.scrollY, current });
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return state;
}
