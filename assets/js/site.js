const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const motto = document.querySelector(".topbar-inner > span");

if (motto) motto.textContent = "Our motto: Learning with purpose";

if (primaryNav && !primaryNav.querySelector('a[href="gallery.html"]')) {
  const admissionsLink = primaryNav.querySelector('a[href="admissions.html"]');
  if (admissionsLink) {
    const galleryLink = document.createElement("a");
    galleryLink.href = "gallery.html";
    galleryLink.textContent = "Gallery";
    primaryNav.insertBefore(galleryLink, admissionsLink.nextSibling);
  }
}

const footerLinks = document.querySelector(".footer-links");
if (footerLinks && !footerLinks.querySelector('a[href="gallery.html"]')) {
  const admissionsFooterLink = footerLinks.querySelector('a[href="admissions.html"]');
  if (admissionsFooterLink) {
    const galleryFooterLink = document.createElement("a");
    galleryFooterLink.href = "gallery.html";
    galleryFooterLink.textContent = "Campus gallery";
    admissionsFooterLink.after(galleryFooterLink);
  }
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
    }
  });
}

const slides = Array.from(document.querySelectorAll(".hero-slide"));
const dots = Array.from(document.querySelectorAll(".carousel-dot"));

if (slides.length && dots.length) {
  let activeIndex = 0;
  let carouselTimer;
  const showSlide = (nextIndex) => {
    activeIndex = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      const active = index === activeIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      dots[index].classList.toggle("is-active", active);
      dots[index].setAttribute("aria-pressed", String(active));
    });
  };
  const startCarousel = () => {
    window.clearInterval(carouselTimer);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      carouselTimer = window.setInterval(() => showSlide(activeIndex + 1), 6000);
    }
  };

  dots.forEach((dot, index) => dot.addEventListener("click", () => {
    showSlide(index);
    startCarousel();
  }));
  document.querySelector("[data-carousel-prev]")?.addEventListener("click", () => {
    showSlide(activeIndex - 1);
    startCarousel();
  });
  document.querySelector("[data-carousel-next]")?.addEventListener("click", () => {
    showSlide(activeIndex + 1);
    startCarousel();
  });
  startCarousel();
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const contactForm = document.querySelector("[data-contact-form]");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const subject = `[Oyom website] ${formData.get("subject")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      formData.get("message"),
    ].join("\n");
    const mailto = `mailto:oyomleo@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const note = document.querySelector("[data-form-note]");
    if (note) note.textContent = "Your email app should open with the message ready to send.";
    window.location.href = mailto;
  });
}
