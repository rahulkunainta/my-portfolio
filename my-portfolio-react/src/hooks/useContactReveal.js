import { useEffect, useRef } from 'react';

export default function useContactReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let last = 0, running = false, timer;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const inView = r.top < window.innerHeight * 0.72 && r.bottom > 120;
      if (inView && !running && Date.now() - last > 3000) {
        running = true;
        el.classList.remove('show-contact');
        void el.offsetWidth;
        timer = setTimeout(() => el.classList.add('show-contact'), 150);
        last = Date.now();
      }
      if (!inView) { running = false; el.classList.remove('show-contact'); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(timer); };
  }, []);
  return ref;
}
