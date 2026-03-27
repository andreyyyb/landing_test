const visionaryItems = document.querySelectorAll(".visionary-item");

visionaryItems.forEach((item) => {
  item.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = item.classList.contains("is-open");
    visionaryItems.forEach((el) => el.classList.remove("is-open"));
    if (!isOpen) item.classList.add("is-open");
  });
});

document.addEventListener("click", () => {
  visionaryItems.forEach((item) => item.classList.remove("is-open"));
});

const revealSections = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealSections.forEach((section) => revealObserver.observe(section));

const cursorOrb = document.querySelector(".cursor-orb");
if (cursorOrb) {
  window.addEventListener("mousemove", (event) => {
    cursorOrb.style.left = `${event.clientX}px`;
    cursorOrb.style.top = `${event.clientY}px`;
  });
}
