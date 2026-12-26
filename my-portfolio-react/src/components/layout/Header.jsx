import useScrollSpy from '../../hooks/useScrollSpy';
export default function Header() {
  const { y, current } = useScrollSpy();
  return (
    <>
<nav className={`premium-nav${y > window.innerHeight * 0.6 ? ' show-nav' : ''}${y > 50 ? ' scrolled' : ''}`}>
  <ul className="nav-links">
    <li>
      <a href="#home" className={current === 'home' ? 'nav-link active' : 'nav-link'}>
        <span>01</span>{" "}
home
      </a>
    </li>
    <li>
      <a href="#about" className={current === 'about' ? 'nav-link active' : 'nav-link'}>
        <span>02</span>{" "}
about
      </a>
    </li>
    <li>
      <a href="#showcase" className={current === 'showcase' ? 'nav-link active' : 'nav-link'}>
        <span>03</span>{" "}
showcase
      </a>
    </li>
    <li>
      <a href="#contact" className={current === 'contact' ? 'nav-link active' : 'nav-link'}>
        <span>04</span>{" "}
contact
      </a>
    </li>
  </ul>
</nav>
    </>
  );
}
