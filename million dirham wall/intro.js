const slides = document.querySelectorAll('.intro-slide');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

function nextSlide() {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    showSlide(currentSlide);
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    showSlide(currentSlide);
  }
}

// Attach event listeners to all Next buttons
document.querySelectorAll('#nextBtn').forEach(btn =>
  btn.addEventListener('click', nextSlide)
);

// Attach event listeners to all Back buttons
document.querySelectorAll('#prevBtn').forEach(btn =>
  btn.addEventListener('click', prevSlide)
);

// Show first slide initially
showSlide(currentSlide);
