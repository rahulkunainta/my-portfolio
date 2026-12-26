import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    let x = 0, y = 0, ox = 0, oy = 0, frame;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      dot.current.style.left = `${x}px`; dot.current.style.top = `${y}px`;
      document.body.style.setProperty('--x', `${x}px`);
      document.body.style.setProperty('--y', `${y}px`);
    };
    const hover = (e) => ring.current.classList.toggle('cursor-hover', !!e.target.closest('a, button, .btn'));
    const loop = () => {
      ox += (x - ox) * 0.1; oy += (y - oy) * 0.1;
      ring.current.style.left = `${ox}px`; ring.current.style.top = `${oy}px`;
      frame = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', hover);
    loop();
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', hover);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (<><div className="cursor-dot" ref={dot}></div><div className="cursor-outline" ref={ring}></div></>);
}
