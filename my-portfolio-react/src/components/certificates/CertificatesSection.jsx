import { useState } from 'react';
import certificates from '../../data/certificates';
import CertificatePopup from './CertificatePopup';

export default function CertificatesSection() {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="certificates-grid">
        {certificates.map(({ image, title, text }) => (
          <div className="certificate-card" key={image}>
            <div className="certificate-image-wrapper">
              <img src={image} className="certificate-image" alt={`${title.trim()} certificate`} />
              <div className="certificate-overlay">
                <button className="view-certificate-btn" onClick={() => setOpen(image)}>View</button>
              </div>
            </div>
            <div className="certificate-content"><h3>{title}</h3><p>{text}</p></div>
          </div>
        ))}
      </div>
      {open && <CertificatePopup image={open} onClose={() => setOpen(null)} />}
    </>
  );
}
