// Fade-in animado dos cards conforme aparecem na tela
const cards = document.querySelectorAll('details');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('card-visible');
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => {
  observer.observe(card);
});

// Scroll suave nos links do menu
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Ripple effect nos botões
document.querySelectorAll('form button').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const circle = document.createElement('span');
    circle.className = 'ripple';
    circle.style.left = e.offsetX + 'px';
    circle.style.top = e.offsetY + 'px';
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 700);
  });
});

// Mostrar/ocultar imagem decorativa
document.getElementById('toggle-img').addEventListener('click', function() {
  const img = document.querySelector('.decor');
  img.style.display = img.style.display === 'none' ? 'block' : 'none';
});