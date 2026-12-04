const revealItems = document.querySelectorAll(
  ".section-heading, .project, .about-copy, .contact"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => {
  item.style.opacity = "0";
  item.style.transform = "translateY(24px)";
  item.style.transition =
    "opacity 700ms cubic-bezier(.2,.8,.2,1), transform 700ms cubic-bezier(.2,.8,.2,1)";
  observer.observe(item);
});

const revealedStyle = document.createElement("style");
revealedStyle.textContent =
  ".revealed { opacity: 1 !important; transform: translateY(0) !important; }";
document.head.appendChild(revealedStyle);
