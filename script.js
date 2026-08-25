document.addEventListener("DOMContentLoaded", () => {
  const navShell = document.querySelector(".nav-shell");

  const handleScrollState = () => {
    if (window.scrollY > 24) {
      navShell.classList.add("scrolled");
    } else {
      navShell.classList.remove("scrolled");
    }
  };

  handleScrollState();
  window.addEventListener("scroll", handleScrollState, { passive: true });

  if (window.gsap && window.ScrollTrigger) {
    const { gsap } = window;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".avatar", {
      y: 18,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      delay: 0.15,
    });

    gsap.from([".eyebrow", ".hero h1", ".subtitle", ".stats div", ".hero-actions a"], {
      y: 32,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.25,
    });

    gsap.utils.toArray(".timeline-card, .skill-card, .edu-item, .contact-box, .about-copy").forEach((item) => {
      gsap.from(item, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 86%",
        },
      });
    });

    gsap.utils.toArray(".timeline-dot").forEach((dot) => {
      gsap.fromTo(
        dot,
        { scale: 0.7, opacity: 0.4 },
        {
          scale: 1.2,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: dot,
            start: "top 90%",
          },
        }
      );
    });
  }
});
