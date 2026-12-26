import '@lottiefiles/lottie-player';
import useScrollSpy from '../../hooks/useScrollSpy';
export default function ScrollToTop() {
  const { y } = useScrollSpy();
  const about = document.getElementById('about');
  const show = about ? y > about.offsetTop - 200 : false;
  return (
    <>
<a href="#home" className={show ? 'scroll-top-btn show' : 'scroll-top-btn'} id="scrollTopBtn">
    <lottie-player 
      id="scrollLottie"
      src="/assets/icons/scroll-to-top.json" 
      background="transparent" 
      speed="0.7" 
      loop 
      autoplay>
    </lottie-player></a>
    </>
  );
}
