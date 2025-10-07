// carrusel.js - módulo de carrusel básico
export function initCarrusel(selector) {
  const container = document.querySelector(selector);
  if (!container) return;
  const slides = Array.from(container.querySelectorAll('.slide'));
  if (slides.length === 0) return;
  let i = 0;
  slides.forEach((s, idx) => {
    s.style.display = idx === 0 ? 'block' : 'none';
  });
  setInterval(() => {
    slides[i].style.display = 'none';
    i = (i + 1) % slides.length;
    slides[i].style.display = 'block';
  }, 3000);
}
