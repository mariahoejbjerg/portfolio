const carousel = document.querySelector(".reviews-carousel");

if (carousel) {
  const slides = Array.from(carousel.querySelectorAll(".review-slide"));
  const counter = carousel.querySelector(".reviews-counter");
  let currentIndex = 0;

  carousel.querySelectorAll(".reviews-arrow").forEach((button) => {
    button.addEventListener("click", () => {
      const step = button.dataset.direction === "next" ? 1 : -1;
      slides[currentIndex].hidden = true;
      currentIndex = (currentIndex + step + slides.length) % slides.length;
      slides[currentIndex].hidden = false;
      counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    });
  });
}
