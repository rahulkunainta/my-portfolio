import CustomCursor from '../common/CustomCursor';
import FloatingNavigation from '../common/FloatingNavigation';
import ScrollProgress from '../common/ScrollProgress';
import ScrollToTop from '../common/ScrollToTop';
import Header from './Header';

export default function MainLayout({ children }) {
  return (
    <>
      <ScrollProgress />
      <FloatingNavigation />
      <Header />
      <div className="main-content" id="mainContent">
        {children}
        <ScrollToTop />
      </div>
      <CustomCursor />
    </>
  );
}
