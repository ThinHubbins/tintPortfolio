document.addEventListener("DOMContentLoaded", function() {
  const slides = document.querySelectorAll(".slide");

  window.addEventListener("scroll", function() {
    slides.forEach(slide => {
      const slideTop = slide.getBoundingClientRect().top;
      const slideBottom = slide.getBoundingClientRect().bottom;
      const windowHeight = window.innerHeight;

      if (slideTop < windowHeight && slideBottom > 0) {
        const percentage = (windowHeight - slideTop) / (windowHeight + slide.clientHeight) * 100;
        const scale = 1 + (percentage / 100);
        slide.style.height = `${20 * scale}vh`; // Adjust this value to control the maximum height
        slide.querySelector("img").style.transform = `scale(${scale})`;
      }
    });
  });
});
