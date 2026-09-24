 
const toggleBtn = document.querySelector(".toggle-btn");
const floatingMenu = document.querySelector(".floating-menu");
const toggleIcon = toggleBtn.querySelector("i");

toggleBtn.addEventListener("click", () => {
  floatingMenu.classList.toggle("active");
  toggleBtn.classList.toggle("active");

  if (floatingMenu.classList.contains("active")) {
    toggleIcon.classList.remove("fa-bars");
    toggleIcon.classList.add("fa-xmark");
  } else {
    toggleIcon.classList.remove("fa-xmark");
    toggleIcon.classList.add("fa-bars");
  }
});

document.querySelectorAll(".menu-item").forEach(item => {
  item.addEventListener("click", () => {
    floatingMenu.classList.remove("active");
    toggleBtn.classList.remove("active");
    toggleIcon.classList.remove("fa-xmark");
    toggleIcon.classList.add("fa-bars");
  });
});

 

const hiddenElements = document.querySelectorAll(".hidden");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

hiddenElements.forEach((el) => observer.observe(el));

const typingText = document.getElementById("typing-text");
if (typingText) {
  const text = `I'm Rahul Kunainta, a Java Full Stack Developer driven by one idea: great technology should feel as good as it works. I turn concepts into polished, scalable, and secure digital products by combining powerful Java-based architectures with modern, engaging interfaces and cloud technologies. With expertise in Java, Spring Boot, Hibernate, REST APIs, MySQL, Java EE, HTML, CSS, JavaScript, React, and AWS, I build everything from robust backend systems to immersive user experiences and cloud-ready applications. For me, every project is more than code—it's an opportunity to create something useful, memorable, and built to last.`;

  let index = 0;
  function typeParagraph() {
    if (index < text.length) {
      typingText.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeParagraph, 20);
    }
  }
  typeParagraph();
}

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function () {
    alert("Message Sent Successfully!");
  });
}

document.addEventListener("mousemove", (e) => {
  document.body.style.setProperty("--x", e.clientX + "px");
  document.body.style.setProperty("--y", e.clientY + "px");
});

window.addEventListener("scroll", () => {
  let scroll =
    (window.scrollY /
      (document.body.scrollHeight - window.innerHeight)) * 100;

  document.getElementById("progress-bar").style.width = scroll + "%";
});

VanillaTilt.init(document.querySelectorAll(".project-card"), {
  max: 10,
  speed: 400,
  glare: true,
  "max-glare": 0.3,
});

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

let mouseX = 0;
let mouseY = 0;

let outlineX = 0;
let outlineY = 0;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;
});

function animateCursor() {
  outlineX += (mouseX - outlineX) * 0.10;
  outlineY += (mouseY - outlineY) * 0.10;

  cursorOutline.style.left = `${outlineX}px`;
  cursorOutline.style.top = `${outlineY}px`;

  requestAnimationFrame(animateCursor);
}

animateCursor();

const hoverItems = document.querySelectorAll(
  "a, button, .btn, .nav-link, .hero-nav-link"
);

hoverItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    cursorOutline.classList.add("cursor-hover");
  });

  item.addEventListener("mouseleave", () => {
    cursorOutline.classList.remove("cursor-hover");
  });
});

const navbar = document.querySelector(".premium-nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > window.innerHeight * 0.6) {
    navbar.classList.add("show-nav");
  } else {
    navbar.classList.remove("show-nav");
  }

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 180;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

const tabs = document.querySelectorAll('.tab-btn');
const views = document.querySelectorAll('.showcase-view');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    views.forEach(view => view.classList.remove('active'));

    const targetId = tab.getAttribute('data-tab') + '-view';
    document.getElementById(targetId).classList.add('active');
  });
});

const showcaseTabs = document.querySelectorAll(".tab-btn");
const showcaseViews = document.querySelectorAll(".showcase-view");
const toggleMainBtn = document.getElementById("toggleProjectsBtn");
const hiddenProjects = document.querySelectorAll(".collapsed-projects");
const hiddenCertificates = document.querySelectorAll(".hidden-certificate");

let currentSection = "projects";
let projectsExpanded = false;
let certificatesExpanded = false;

showcaseTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    showcaseTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    showcaseViews.forEach(view => view.classList.remove("active"));

    const target = tab.getAttribute("data-tab");
    document.getElementById(target + "-view").classList.add("active");

    currentSection = target;

    if (currentSection === "projects") {
      toggleMainBtn.innerHTML = `
        <span>
          ${projectsExpanded ? "See Less" : "View All Projects"}
        </span>
        <i class="fa-solid ${projectsExpanded ? "fa-arrow-up" : "fa-arrow-right-long"}"></i>
      `;
    } else if (currentSection === "certificates") {
      toggleMainBtn.innerHTML = `
        <span>
          ${certificatesExpanded ? "See Less" : "View All Certificates"}
        </span>
        <i class="fa-solid ${certificatesExpanded ? "fa-arrow-up" : "fa-arrow-right-long"}"></i>
      `;
    } else {
      toggleMainBtn.style.display = "none";
      return;
    }

    toggleMainBtn.style.display = "flex";
  });
});

toggleMainBtn.addEventListener("click", () => {
  if (currentSection === "projects") {
    projectsExpanded = !projectsExpanded;

    const projectsGrid = document.querySelector(".projects-grid");
    projectsGrid.classList.toggle("show-all", projectsExpanded);

    toggleMainBtn.innerHTML = `
    <span>
      ${projectsExpanded ? "See Less" : "View All Projects"}
    </span>
    <i class="fa-solid ${projectsExpanded ? "fa-arrow-up" : "fa-arrow-right-long"}"></i>
  `;
  }

  if (currentSection === "certificates") {
    certificatesExpanded = !certificatesExpanded;

    hiddenCertificates.forEach(card => {
      card.classList.toggle("show-certificate", certificatesExpanded);
    });

    toggleMainBtn.innerHTML = `
      <span>
        ${certificatesExpanded ? "See Less" : "View All Certificates"}
      </span>
      <i class="fa-solid ${certificatesExpanded ? "fa-arrow-up" : "fa-arrow-right-long"}"></i>
    `;
  }
});

const certificatePopup = document.getElementById("certificatePopup");
const popupImage = document.getElementById("popupCertificateImage");
const closeCertificatePopup = document.getElementById("closeCertificatePopup");
const certificateBtns = document.querySelectorAll(".view-certificate-btn");

certificateBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const imgSrc = btn.getAttribute("data-img");
    popupImage.src = imgSrc;
    certificatePopup.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

closeCertificatePopup.addEventListener("click", () => {
  certificatePopup.classList.remove("active");
  document.body.style.overflow = "auto";
});

certificatePopup.addEventListener("click", (e) => {
  if (e.target === certificatePopup) {
    certificatePopup.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

const techWaveTabV3 = document.querySelector('[data-tab="techstack"]');
const techWaveViewV3 = document.getElementById("tech-orbit-view-v3");
const techWaveBoxesV3 = document.querySelectorAll(".tech-box-v3");

if (techWaveTabV3) {
  techWaveTabV3.addEventListener("click", () => {
    document.querySelectorAll(".showcase-view").forEach((view) => {
      view.classList.remove("active");
    });

    techWaveViewV3.classList.add("active");

    const btn = document.getElementById("toggleProjectsBtn");
    if (btn) {
      btn.style.display = "none";
    }

    techWaveBoxesV3.forEach((box) => {
      box.classList.remove("show-wave");
    });

    const waveOrderV3 = [
      [12],
      [7, 11, 13, 17],
      [6, 8, 10, 14, 16, 18],
      [2, 5, 9, 15, 19, 22],
      [1, 3, 4, 20, 21, 23],
      [0, 24]
    ];

    waveOrderV3.forEach((layer, index) => {
      setTimeout(() => {
        layer.forEach((itemIndex) => {
          techWaveBoxesV3[itemIndex].classList.add("show-wave");
        });
      }, index * 220);
    });
  });
}

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  const aboutSection = document.getElementById("about");
  const aboutTop = aboutSection.offsetTop;

  if (window.scrollY > aboutTop - 200) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

gsap.registerPlugin(ScrollTrigger);

gsap.fromTo(".mini-about-card",
  {
    opacity: 0,
    y: 120,
    x: () => gsap.utils.random(-200, 200),
    rotate: () => gsap.utils.random(-25, 25),
    scale: 0.6,
  },
  {
    opacity: 1,
    y: 0,
    x: 0,
    rotate: 0,
    scale: 1,
    duration: 1.4,
    ease: "power4.out",
    stagger: {
      each: 0.18
    },
    scrollTrigger: {
      trigger: ".about-bottom-cards",
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });

const contactSection = document.querySelector(".contact-section");

let lastVisit = 0;
let animationRunning = false;

window.addEventListener("scroll", () => {
  const rect = contactSection.getBoundingClientRect();
  const inView = rect.top < window.innerHeight * 0.72 && rect.bottom > 120;
  const now = Date.now();

  if (inView && !animationRunning) {
    if (now - lastVisit > 3000) {
      animationRunning = true;
      contactSection.classList.remove("show-contact");
      void contactSection.offsetWidth;

      setTimeout(() => {
        contactSection.classList.add("show-contact");
      }, 150);

      lastVisit = now;
    }
  }

  if (!inView) {
    animationRunning = false;
    contactSection.classList.remove("show-contact");
  }
});

if (window.innerWidth <= 768) {
  const container = document.querySelector(".about-bottom-cards");
  let cards = document.querySelectorAll(".mini-about-card");

  cards.forEach(card => card.style.opacity = "1");

  function updateCards() {
    cards.forEach((card, index) => {
      card.classList.remove(
        "card-pos-0",
        "card-pos-1",
        "card-pos-2",
        "card-pos-3"
      );

      card.classList.add(`card-pos-${index}`);
    });
  }

  updateCards();

  container.addEventListener("click", () => {
    container.appendChild(cards[0]);
    cards = document.querySelectorAll(".mini-about-card");
    updateCards();
  });
}



if (window.innerWidth <= 768) {
  const container = document.querySelector(".about-bottom-cards");
  let cards = document.querySelectorAll(".mini-about-card");

  cards.forEach(card => {
    card.style.opacity = "1";
    card.style.transform = "none"; 
  });

  function updateCards() {
    cards.forEach((card, index) => {
      card.classList.remove(
        "card-pos-0",
        "card-pos-1",
        "card-pos-2",
        "card-pos-3"
      );
      card.classList.add(`card-pos-${index}`);
    });
  }

  updateCards();

  container.addEventListener("click", () => {
    container.appendChild(cards[0]);
    cards = document.querySelectorAll(".mini-about-card");
    
    cards.forEach(card => {
      card.style.transform = "";
    });

    updateCards();
  });
}

gsap.registerPlugin(ScrollTrigger);

gsap.fromTo(".mini-about-card",
  {
    opacity: 0,
    y: 120,
    x: () => gsap.utils.random(-200, 200),
    rotate: () => gsap.utils.random(-25, 25),
    scale: 0.6,
  },
  {
    opacity: 1,
    y: 0,
    x: 0,
    rotate: 0,
    scale: 1,
    duration: 1.4,
    ease: "power4.out",
    stagger: {
      each: 0.18
    },
    scrollTrigger: {
      trigger: ".about-bottom-cards",
      start: "top 80%",
      toggleActions: "play none none reverse",
      onLeaveBack: () => {
        if (window.innerWidth <= 768) {
          const cards = document.querySelectorAll(".mini-about-card");
          cards.forEach(card => card.style.opacity = "0");
        }
      }
    }
  }
);

if (window.innerWidth <= 768) {
  const container = document.querySelector(".about-bottom-cards");
  let cards = document.querySelectorAll(".mini-about-card");

  function updateCards() {
    cards.forEach((card, index) => {
      card.classList.remove(
        "card-pos-0",
        "card-pos-1",
        "card-pos-2",
        "card-pos-3"
      );
      card.classList.add(`card-pos-${index}`);
    });
  }

  updateCards();

  container.addEventListener("click", () => {
    gsap.killTweensOf(cards); 
    
    cards.forEach(card => {
      card.style.transform = "none";
      card.style.opacity = "1";
    });

    container.appendChild(cards[0]);
    cards = document.querySelectorAll(".mini-about-card");
    updateCards();
  });
}


document.addEventListener("DOMContentLoaded", () => {

  const resumeModal = document.getElementById("resumeModal");
  const viewResumeBtn = document.getElementById("viewResumeBtn");
  const closeResume = document.getElementById("closeResume");

  function openModal(e) {
    e.preventDefault();
    resumeModal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    resumeModal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  viewResumeBtn.addEventListener("click", openModal);
  closeResume.addEventListener("click", closeModal);

});
