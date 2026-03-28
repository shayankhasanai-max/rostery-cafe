const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      obs.unobserve(entry.target);
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item, idx) => {
  item.style.animationDelay = `${idx * 0.07}s`;
  observer.observe(item);
});
