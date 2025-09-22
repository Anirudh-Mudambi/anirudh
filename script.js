// Scroll animation for sections
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
});
sections.forEach(section => observer.observe(section));

// Fade video on scroll
const bgVideo = document.getElementById("bgVideo");
const header = document.querySelector(".hero");
let lastScrollY = window.scrollY;

// Scroll listener
window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  const headerHeight = header.offsetHeight;

  // Fade effect
  const fadePoint = headerHeight;
  const opacity = Math.max(1 - currentScrollY / fadePoint, 0.3);
  bgVideo.style.opacity = opacity;

  // Pause when scrolled past header, resume when back
  if (currentScrollY > headerHeight) {
    bgVideo.pause();
  } else {
    bgVideo.play();
  }

  lastScrollY = currentScrollY;
});

// Stop video after one full play
bgVideo.addEventListener("ended", () => {
  bgVideo.pause();
  bgVideo.currentTime = 0;
});

console.log("Available voices:", availableVoices);
utterance.voice = availableVoices.find(v => v.name === "Google हिन्दी");

    