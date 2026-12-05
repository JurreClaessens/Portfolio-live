// Eenvoudige slideshow: toont één dia tegelijk, met knoppen en pijltjestoetsen.
const slideshow = document.getElementById("slideshow");

if (slideshow) {
  const slides = slideshow.querySelectorAll(".slide");
  const counter = slideshow.querySelector("[data-slide-current]");
  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
    });
    counter.textContent = current + 1;
  }

  slideshow.querySelector('[data-slide="prev"]').addEventListener("click", () => showSlide(current - 1));
  slideshow.querySelector('[data-slide="next"]').addEventListener("click", () => showSlide(current + 1));

  slideshow.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showSlide(current - 1);
    if (event.key === "ArrowRight") showSlide(current + 1);
  });
}
