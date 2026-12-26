import useBodyLock from '../../hooks/useBodyLock';
export default function ResumeModal({ onClose }) {
  useBodyLock();
  return (
    <>
<div id="resumeModal" className="resume-modal" style={{ display: 'flex' }}>
  <div className="resume-modal-content">
    <button className="close-btn" id="closeResume" onClick={onClose}>&times;</button>{" "}
<iframe title="Resume"
      src="/assets/resume/RAHUL_KUNAINTA_RESUME.pdf"
      width="100%"
      height="100%"
      frameBorder="0">
    </iframe>
  </div>
</div>
    </>
  );
}
