import { useState } from 'react';
export default function FloatingNavigation() {
  const [open, setOpen] = useState(false);
  return (
    <>
<div className={open ? 'toggle-btn active' : 'toggle-btn'} id="menuToggle" onClick={() => setOpen(!open)}>
  <i key={String(open)} className={open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
</div>
<div className={open ? 'floating-menu active' : 'floating-menu'} id="floatingMenu" onClick={(e) => e.target.closest('.menu-item') && setOpen(false)}>

  <a href="#home" className="menu-item" data-name="Home">
    <i className="fa-solid fa-house"></i>
  </a>{" "}
<a href="#about" className="menu-item" data-name="About">
    <i className="fa-solid fa-user"></i>
  </a>{" "}
<a href="#showcase" className="menu-item" data-name="Showcase">
    <i className="fa-solid fa-layer-group"></i>
  </a>{" "}
<a href="#contact" className="menu-item" data-name="Contact">
    <i className="fa-solid fa-envelope"></i>
  </a>
</div>
    </>
  );
}
