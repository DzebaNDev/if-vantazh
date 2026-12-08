// Ініціалізація іконок Lucide
lucide.createIcons();


// Мобільне меню
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Акордеон "Часті запитання" (FAQ)
const faqButtons = document.querySelectorAll('.faq-btn');

faqButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector('.faq-icon');
    const isOpen = !content.classList.contains('hidden');

    // Закриваємо всі інші відкриті пункти
    document.querySelectorAll('.faq-content').forEach((el) => el.classList.add('hidden'));
    document.querySelectorAll('.faq-icon').forEach((el) => el.classList.remove('rotate-180'));

    if (!isOpen) {
      content.classList.remove('hidden');
      icon.classList.add('rotate-180');
    }
  });
});

// Слайдер секції "Наші роботи"
const worksSlider = document.getElementById('works-slider');
const worksPrev = document.getElementById('works-prev');
const worksNext = document.getElementById('works-next');
const workSlides = Array.from(document.querySelectorAll('.work-slide'));

function scrollSlider(direction) {
  if (!workSlides.length) return;
  const step = workSlides[0].offsetWidth + 16; // ширина фото + відступ gap-4
  worksSlider.scrollBy({ left: direction * step, behavior: 'smooth' });
}

worksPrev?.addEventListener('click', () => scrollSlider(-1));
worksNext?.addEventListener('click', () => scrollSlider(1));

// Лайтбокс із гортанням фото
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentIndex = 0;
let touchStartX = 0;

function showPhoto(index) {
  currentIndex = (index + workSlides.length) % workSlides.length;
  const img = workSlides[currentIndex].querySelector('img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCounter.textContent = `${currentIndex + 1} / ${workSlides.length}`;
}

function openLightbox(index) {
  showPhoto(index);
  lightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.add('hidden');
  document.body.style.overflow = '';
}

workSlides.forEach((slide, index) => {
  slide.addEventListener('click', () => openLightbox(index));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => showPhoto(currentIndex - 1));
lightboxNext.addEventListener('click', () => showPhoto(currentIndex + 1));

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Гортання клавішами на ПК
document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') showPhoto(currentIndex + 1);
  if (e.key === 'ArrowLeft') showPhoto(currentIndex - 1);
});

// Свайп пальцем у відкритому фото на телефоні
lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 40) {
    showPhoto(diff > 0 ? currentIndex + 1 : currentIndex - 1);
  }
}, { passive: true });