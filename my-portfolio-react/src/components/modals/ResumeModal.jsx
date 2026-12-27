
import useBodyLock from '../../hooks/useBodyLock';

export default function ResumeModal({ onClose }) {
  useBodyLock();

  const pdfUrl = `${import.meta.env.BASE_URL}assets/resume/Rahul's Resume.pdf`;

  return (
    <div
      id="resumeModal"
      className="resume-modal"
      onClick={onClose}
    >
      <div
        className="resume-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-btn"
          id="closeResume"
          onClick={onClose}
          aria-label="Close resume"
        >
          &times;
        </button>

        <iframe
          title="Rahul Resume"
          src={pdfUrl}
          width="100%"
          height="100%"
          frameBorder="0"
        />
      </div>
    </div>
  );
}
