
/* =========================================
   BALLYBERRY — PORTFOLIO JAVASCRIPT
========================================= */


/* =========================================
   1. SELECT HTML ELEMENTS
========================================= */

const header = document.querySelector(".site-header");

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("primary-navigation");

const navItems = document.querySelectorAll(".nav-link");

const contactForm = document.getElementById("contact-form");

const formFeedback = document.getElementById("form-feedback");


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

function closeMenu() {

  menuToggle.classList.remove("open");

  navLinks.classList.remove("open");

  document.body.classList.remove("menu-open");

  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.setAttribute("aria-label", "Open navigation");

}


function openMenu() {

  menuToggle.classList.add("open");

  navLinks.classList.add("open");

  document.body.classList.add("menu-open");

  menuToggle.setAttribute("aria-expanded", "true");

  menuToggle.setAttribute("aria-label", "Close navigation");

}


menuToggle.addEventListener("click", () => {

  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

  if (isOpen) {

    closeMenu();

  } else {

    openMenu();

  }

});


/* CLOSE MENU WHEN A LINK IS CLICKED */

navItems.forEach((link) => {

  link.addEventListener("click", () => {

    closeMenu();

  });

});


/* CLOSE MENU WHEN ESCAPE IS PRESSED */

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    closeMenu();

  }

});


/* CLOSE MENU WHEN SCREEN IS RESIZED TO DESKTOP */

window.addEventListener("resize", () => {

  if (window.innerWidth > 760) {

    closeMenu();

  }

});


/* =========================================
   3. HEADER SCROLL EFFECT
========================================= */

function updateHeader() {

  if (window.scrollY > 40) {

    header.classList.add("scrolled");

  } else {

    header.classList.remove("scrolled");

  }

}


window.addEventListener("scroll", updateHeader, {
  passive: true
});


/* CHECK HEADER WHEN PAGE LOADS */

updateHeader();


/* =========================================
   4. ACTIVE NAVIGATION LINKS
========================================= */

const pageSections = document.querySelectorAll(
  "main section[id]"
);


const sectionObserver = new IntersectionObserver(

  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        const currentId = entry.target.getAttribute("id");

        navItems.forEach((link) => {

          link.classList.remove("active");

          if (link.getAttribute("href") === `#${currentId}`) {

            link.classList.add("active");

          }

        });

      }

    });

  },

  {
    rootMargin: "-35% 0px -55% 0px"
  }

);


pageSections.forEach((section) => {

  sectionObserver.observe(section);

});


/* =========================================
   5. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(
  ".section-heading, .about-content, .skill-card, .project-card, .journey-item, .journey-intro, .why-me-content, .contact-content"
);


const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;


if ("IntersectionObserver" in window && !prefersReducedMotion) {

  const revealObserver = new IntersectionObserver(

    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.animate(

            [
              {
                opacity: 0,
                transform: "translateY(35px)"
              },

              {
                opacity: 1,
                transform: "translateY(0)"
              }

            ],

            {
              duration: 850,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "both"
            }

          );

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12
    }

  );


  revealElements.forEach((element) => {

    revealObserver.observe(element);

  });

}


/* =========================================
   6. CONTACT FORM VALIDATION
========================================= */


/*
  IMPORTANT:
*/

const whatsappNumber = "2347045576031";


contactForm.addEventListener("submit", (event) => {

  event.preventDefault();


  /* GET FORM INFORMATION */

  const name = document.getElementById("contact-name").value.trim();

  const email = document.getElementById("contact-email").value.trim();

  const service = document.getElementById("contact-service").value;

  const message = document.getElementById("contact-message").value.trim();


  /* CHECK EMPTY FIELDS */

  if (!name || !email || !service || !message) {

    formFeedback.textContent = "Please complete all the required fields.";

    return;

  }


  /* CHECK EMAIL FORMAT */

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {

    formFeedback.textContent = "Please enter a valid email address.";

    return;

  }


  /* CHECK WHATSAPP NUMBER */

  if (!/^\+?[0-9]{10,15}$/.test(whatsappNumber)) {

    formFeedback.textContent =
      "Contact form needs your WhatsApp number configured before it can send inquiries.";

    return;

  }


  /* CREATE WHATSAPP MESSAGE */

  const whatsappMessage =

    `Hello BALLYBERRY!

My name is ${name}.

My email: ${email}

Service needed: ${service}

Project details:
${message}

I'm interested in discussing this project with you.`;


  /* CREATE WHATSAPP LINK */

  const whatsappURL =

    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


  /* OPEN WHATSAPP */

  const whatsappWindow = window.open(
    whatsappURL,
    "_blank",
    "noopener,noreferrer"
  );


  if (whatsappWindow) {

    formFeedback.textContent =
      "Your inquiry is ready in WhatsApp. Please send the message there.";

  } else {

    formFeedback.textContent =
      "WhatsApp could not open. Please allow pop-ups and try again.";

  }

});


// =================================
// BALLYBERRY PRELOADER
// =================================

window.addEventListener("load", () => {

  const preloader = document.getElementById("preloader");

  if (!preloader) return;

  preloader.classList.add("is-hidden");

  setTimeout(() => {
    preloader.remove();
  }, 900);

});



// =================================
// BALLYBERRY SCROLL PROGRESS
// =================================

const progressBar = document.getElementById("scroll-progress-bar");

if (progressBar) {

  function updateScrollProgress() {

    const scrollTop = window.scrollY;

    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
      ? (scrollTop / scrollHeight) * 100
      : 0;

    progressBar.style.width = `${progress}%`;

  }

  window.addEventListener("scroll", updateScrollProgress, {
    passive: true
  });

  window.addEventListener("resize", updateScrollProgress);

  updateScrollProgress();

}




/* =========================================
   7. FOOTER YEAR
========================================= */

const footerCopyright = document.querySelector(".footer-bottom p");

if (footerCopyright) {

  footerCopyright.textContent =
    `© ${new Date().getFullYear()} BALLYBERRY. All rights reserved.`;

}


/* =========================================
   8. WEBSITE READY
========================================= */

console.log(
  "BALLYBERRY Portfolio initialized successfully."
);
