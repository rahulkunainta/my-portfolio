import useContactReveal from '../../hooks/useContactReveal';
export default function ContactSection() {
  const ref = useContactReveal();
  return (
    <>
<section className="contact-section" id="contact" ref={ref}>
  <div className="contact-screen">
    <div className="contact-left">
      <div className="contact-floating-shape"></div>
      <p className="contact-mini-title">STAY CONNECTED</p>
      <h2>Contact Me<span>.</span></h2>
      <p className="contact-text">
        I read all messages carefully and usually reply very quickly.
        Have a project idea, freelance work or collaboration in mind?
        Let’s create something powerful together.
      </p>
      <div className="contact-info-mini">
        <div className="mini-icon-box">
          <i className="fa-brands fa-whatsapp"></i>
        </div>
        <div>
          <h4>Quick Response</h4>
          <p>Available for freelance & collaborations.</p>
        </div>
      </div>
      <div className="contact-divider"></div>
      <div className="contact-socials">
        <a href="https://wa.me/918219615769" target="_blank">
          <i className="fa-brands fa-whatsapp"></i>
        </a>{" "}
<a href="https://maps.google.com/?q=Rohru+Himachal+Pradesh" target="_blank">
          <i className="fa-solid fa-location-dot"></i>
        </a>{" "}
<a href="https://t.me/rahulkunainta" target="_blank">
          <i className="fa-brands fa-telegram"></i>
        </a>
      </div>
    </div>

    <div className="contact-right">
      <div className="contact-bg-overlay"></div>
      <div className="contact-form-box">
        <h3>Send Me A Message</h3>
        <form action="https://api.web3forms.com/submit" method="POST" className="modern-contact-form">
          <input type="hidden" name="access_key" value="fe2c5e3a-e46b-4970-8d60-376af1550e9f" />
          <div className="dual-inputs">
            <div className="input-box">
              <span>Your Name</span>{" "}
<input type="text" name="name" placeholder="Rahul Kunainta" required />
            </div>
            <div className="input-box">
              <span>Email Address</span>{" "}
<input type="email" name="email" placeholder="example@gmail.com" required />
            </div>
          </div>
          <div className="input-box">
            <span>Subject</span>{" "}
<input type="text" name="subject" placeholder="Project Discussion" />
          </div>
          <div className="input-box">
            <span>Message</span>{" "}
<textarea rows={4} name="message" placeholder="Write your message..." required></textarea>
          </div>
          <div className="form-bottom">
            <label className="checkbox-area">
              <input type="checkbox" />
              <span>Let’s build something amazing.</span>
            </label>{" "}
<button type="submit">SEND MESSAGE</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <footer className="footer">
    <p>© 2026 Rahul Kunainta | All Rights Reserved</p>
  </footer>
</section>
    </>
  );
}
