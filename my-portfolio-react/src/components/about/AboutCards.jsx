import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import cards from '../../data/aboutCards';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function AboutCards() {
  const box = useRef(null);
  const [mobile] = useState(() => window.innerWidth <= 768);
  const [order, setOrder] = useState(() => cards.map((_, i) => i));

  useGSAP(() => {
    const els = box.current.children;
    if (mobile) gsap.set(els, { opacity: 1 });
    gsap.fromTo(els,
      { opacity: 0, y: 120, x: () => gsap.utils.random(-200, 200), rotate: () => gsap.utils.random(-25, 25), scale: 0.6 },
      { opacity: 1, y: 0, x: 0, rotate: 0, scale: 1, duration: 1.4, ease: 'power4.out', stagger: { each: 0.18 },
        scrollTrigger: {
          trigger: box.current, start: 'top 80%', toggleActions: 'play none none reverse',
          onLeaveBack: () => { if (window.innerWidth <= 768) [...els].forEach((c) => { c.style.opacity = '0'; }); },
        } });
  }, { scope: box });

  const rotate = () => {
    if (!mobile) return;
    const els = [...box.current.children];
    gsap.killTweensOf(els);
    els.forEach((c) => { c.style.transform = 'none'; c.style.opacity = '1'; });
    setOrder(([first, ...rest]) => [...rest, first]);
  };

  return (
    <div className="about-bottom-cards" ref={box} onClick={rotate}>
      {order.map((id, position) => (
        <div key={id} className={mobile ? `mini-about-card card-pos-${position}` : 'mini-about-card'}>
          <div className="mini-icon"><i className={cards[id].icon}></i></div>
          <div className="mini-card-content">
            <h3>{cards[id].title}</h3>
            <p>{cards[id].text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
