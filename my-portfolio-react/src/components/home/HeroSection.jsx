import '@lottiefiles/lottie-player';
export default function HeroSection() {
  return (
    <>
<section className="panel hero" id="home">
<nav className="hero-navbar">
  <div className="hero-logo">
    Port<span>folio.</span>
  </div>
  <ul className="hero-nav-links">
    <li>
      <a href="#home" className="hero-nav-link active">
        <span>01</span>{" "}
home
      </a>
    </li>
    <li>
      <a href="#about" className="hero-nav-link">
        <span>02</span>{" "}
about
      </a>
    </li>
    <li>
      <a href="#showcase" className="hero-nav-link">
        <span>03</span>{" "}
Showcase
      </a>
    </li>
    <li>
      <a href="#contact" className="hero-nav-link">
        <span>04</span>{" "}
contact
      </a>
    </li>
  </ul>
</nav>

<div className="hero-left">
  <p className="intro">HELLO, I'M</p>
  <h1>Rahul Kunainta</h1>
  <h2>Java Full Stack Developer</h2>
  <p className="hero-text">
   I build websites, web applications, REST APIs, and Android apps that turn your ideas into real, usable products — backed by clean Java and Spring Boot architecture.
  </p>
  <div className="hero-buttons">
    <a href="#projects" className="btn primary-btn">Explore My Work</a>{" "}
<a href="#contact" className="btn secondary-btn">Let's Connect</a>
  </div>
  <div className="social-icons">
      <a href="https://github.com/rahulkunainta" target="_blank" rel="noreferrer"><i className="fa-brands fa-github"></i></a>{" "}
<a href="https://www.facebook.com/rahulkunainta.10/" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook"></i></a>{" "}
<a href="https://www.instagram.com/kunainta_/" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram"></i></a>{" "}
<a href="https://www.linkedin.com/in/rahul-kunainta-a7a238397/" target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin"></i></a>
  </div>
</div>

<div className="hero-right">
  <div className="hero-image">
    <img src="/assets/pictures/profile.jpg" alt="" />
    <div className="floating-tech html">
      <i className="fa-brands fa-html5"></i>
    </div>
    <div className="floating-tech css">
      <i className="fa-brands fa-css3-alt"></i>
    </div>
    <div className="floating-tech js">
      <i className="fa-brands fa-js"></i>
    </div>
    <div className="floating-tech java">
      <i className="fa-brands fa-java"></i>
    </div>
    <div className="floating-tech react">
      <i className="fa-brands fa-react"></i>
    </div>
    <div className="floating-tech github">
      <i className="fa-brands fa-github"></i>
    </div>
    <div className="floating-tech spring">
  <i className="fa-solid fa-leaf"></i>
</div>
<div className="floating-tech mysql">
  <i className="fa-solid fa-database"></i>
</div>
<div className="floating-tech android">
  <i className="fa-brands fa-android"></i>
</div>
<div className="floating-tech git">
  <i className="fa-brands fa-git-alt"></i>
</div>
  </div>
</div>

 
<div className="scroll-indicator">
  <a href="#about" className="scroll-mouse">
    <lottie-player 
      id="scrollLottie"
      src="/assets/icons/scrolling.json" 
      background="transparent" 
      speed="1.1" 
      style={{ width: 75, height: 80 }}
      loop 
      autoplay>
    </lottie-player>
  </a>
</div>
</section>
    </>
  );
}
