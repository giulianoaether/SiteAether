const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 80, 240)}ms`;
  observer.observe(element);
});

const headerEmailButton = document.querySelector(".header-email");
const headerEmailPanel = document.querySelector(".header-email-panel");

if (headerEmailButton && headerEmailPanel) {
  headerEmailButton.addEventListener("click", () => {
    const isOpen = headerEmailPanel.classList.toggle("is-open");
    headerEmailButton.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (
      !headerEmailPanel.classList.contains("is-open") ||
      headerEmailButton.contains(event.target) ||
      headerEmailPanel.contains(event.target)
    ) {
      return;
    }

    headerEmailPanel.classList.remove("is-open");
    headerEmailButton.setAttribute("aria-expanded", "false");
  });
}
