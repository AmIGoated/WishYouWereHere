// Wish You Were Here project - small interactive parts
 
document.documentElement.classList.add("js");
 
// 1. Fade sections in as you scroll down
const fadeItems = document.querySelectorAll(".fade");
 
const fadeObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
 
fadeItems.forEach(function (item) {
  fadeObserver.observe(item);
});
 
// 2. Highlight the nav link for the section you're reading
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section");
 
const navObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
 
sections.forEach(function (section) {
  navObserver.observe(section);
});
 
// 3. Clinical vs. lyric - swap each row between the two
const toggleButtons = document.querySelectorAll(".toggle");
 
toggleButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const row = button.closest("tr");
    const clinical = row.querySelector(".clinical");
    const lyric = row.querySelector(".lyric");
    const showingLyric = !lyric.hidden;
 
    lyric.hidden = showingLyric;
    clinical.hidden = !showingLyric;
    button.textContent = showingLyric ? "Show the song" : "Show the clinical";
  });
});
 
