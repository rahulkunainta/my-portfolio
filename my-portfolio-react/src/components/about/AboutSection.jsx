
import { useState } from 'react';
import AboutCards from './AboutCards';
import ResumeModal from '../modals/ResumeModal';
import useTypingEffect from '../../hooks/useTypingEffect';
import useRevealOnView from '../../hooks/useRevealOnView';
import { aboutText } from '../../data/about';

const resumePath = `${import.meta.env.BASE_URL}assets/resume/${encodeURIComponent("Rahul's Resume.pdf")}`;

export default function AboutSection() {
  const [resume, setResume] = useState(false);
  const typed = useTypingEffect(aboutText);
  const ref = useRevealOnView();

  return (
    <>
      <section
        className="about-section section hidden"
        ref={ref}
        id="about"
      >
        <div className="about-bg about-bg-1"></div>
        <div className="about-bg about-bg-2"></div>

        <p className="about-tag">
          ABOUT ME
        </p>

        <div className="about-top">
          <h2 className="about-main-heading">
            Building Powerful &
            Modern Full Stack{" "}
            <span>Applications</span>
          </h2>

          <p className="about-subheading">
            A cinematic journey through modern web experiences,
            scalable backend systems and visually refined interfaces.
          </p>
        </div>

        <div className="about-main-layout">
          <div className="about-left-content">
            <div className="about-typing-box">
              <div className="typing-bar"></div>

              <p className="about-typing-text">
                <span id="typing-text">{typed}</span>
              </p>
            </div>

            <div className="about-buttons">
              {/* View Resume */}
              <button
                type="button"
                className="about-btn primary-about-btn"
                id="viewResumeBtn"
                onClick={() => setResume(true)}
              >
                <i className="fa-solid fa-eye"></i>{" "}
                View Resume
              </button>

              {/* Download Resume */}
              <a
                href={resumePath}
                download="Rahul-Resume.pdf"
                className="about-btn secondary-about-btn"
              >
                <i className="fa-solid fa-download"></i>{" "}
                Download
              </a>
            </div>
          </div>

          <div className="about-right-content">
            <div className="developer-image-box">
              <div className="image-glow"></div>

              <lottie-player
                src="https://assets9.lottiefiles.com/packages/lf20_iorpbol0.json"
                background="transparent"
                speed="1"
                loop
                autoplay
                className="developer-lottie"
              />
            </div>
          </div>
        </div>

        <AboutCards />
      </section>

      {resume && (
        <ResumeModal
          onClose={() => setResume(false)}
        />
      )}
    </>
  );
}
