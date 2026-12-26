import useBodyLock from '../../hooks/useBodyLock';
export default function CertificatePopup({ image, onClose }) {
  useBodyLock();
  return (
    <>
<div className="certificate-popup active" onClick={(e) => e.target === e.currentTarget && onClose()} id="certificatePopup">
  <div className="certificate-popup-content">
    <div id="closeCertificatePopup" onClick={onClose}>×</div>
    <img src={image} id="popupCertificateImage" alt="Certificate Preview" />
  </div>
</div>

    </>
  );
}
