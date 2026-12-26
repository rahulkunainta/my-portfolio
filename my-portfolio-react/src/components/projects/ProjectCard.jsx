import { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';

const links = ['fa-brands fa-github', 'fa-solid fa-globe', 'fa-solid fa-image'];

export default function ProjectCard({ collapsed, image, alt, type, title, description, stack }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    VanillaTilt.init(el, { max: 10, speed: 400, glare: true, 'max-glare': 0.3 });
    return () => el.vanillaTilt?.destroy();
  }, []);

  return (
    <div ref={ref} className={collapsed ? 'project-card collapsed-projects' : 'project-card'}>
      <div className="project-image-wrapper"><img src={image} className="project-image" alt={alt} /></div>
      <div className="project-content">
        <div className="project-overlay">
          {links.map((icon) => <a key={icon} href="#" className="overlay-btn"><i className={icon}></i></a>)}
        </div>
        <span className="project-type">{type}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-stack">{stack.map((s) => <span key={s}><i className={s}></i></span>)}</div>
      </div>
    </div>
  );
}
