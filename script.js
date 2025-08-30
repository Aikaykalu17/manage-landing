'use strict';
const menuToggle = document.querySelector('.toggle');
const overlay = document.getElementById('overlay');
const sections = document.querySelectorAll('.section');
const btn = document.querySelector('.first-section-btn');
const footer = document.querySelector('.footer');
const inputBtn = document.querySelector('.input-field-btn');
const input = document.querySelector('.input-footer');
const errorSpan = document.querySelector('.error');
const nav = document.querySelector('.navigation');

// Slider function for swipe events

const initSlider = function () {
  let startX = 0;
  let currentX = 0;
  let slideIndex = 0;
  const slide = document.querySelector('.slider');
  const slides = document.querySelectorAll('.slide');

  slide.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  });

  slide.addEventListener('touchmove', e => {
    // e.preventDefault();
    currentX = e.touches[0].clientX;
  });
  // slide.addEventListener('touchend', () => {
  //   if (currentX - startX > 50) {
  //     slideIndex--;

  //     if (slideIndex < 0) {
  //       slideIndex = slides.length - 1;
  //     }
  //   } else if (startX - currentX > 50) {
  //     slideIndex++;

  //     if (slideIndex >= slides.length) {
  //       slideIndex = 0;
  //     }
  //   }
  //   activateDot(slideIndex);
  //   showSlide(slideIndex);
  // });

  slide.addEventListener('touchend', () => {
    if (startX > currentX) {
      slideIndex++;
      if (slideIndex >= slides.length) {
        slideIndex = 0;
      } else if (slideIndex < currentX) {
        slideIndex--;
      }
    }
    if (slideIndex < 0) {
      slideIndex = slides.length - 1;
      clearInterval(autoSwipeInterval);
    }
    activateDot(slideIndex);
    showSlide(slideIndex);
  });
  const showSlide = function (slide) {
    slides.forEach(
      (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
    );
  };
  const activateDot = function (slide) {
    document
      .querySelectorAll('.dots__dot')
      .forEach(dot => dot.classList.remove('dots__dot--active'));

    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add('dots__dot--active');
  };
  const autoSwipe = function () {
    slideIndex++;
    if (slideIndex >= slides.length) {
      slideIndex = 0;
      clearInterval(autoSwipeInterval);
    }
    activateDot(slideIndex);
    showSlide(slideIndex);
  };
  let autoSwipeInterval;
  setTimeout(() => {
    autoSwipeInterval = setInterval(autoSwipe, 5000);
  }, 15000);
};

initSlider();

// Call initSlider only when the page has loaded

document.addEventListener('DOMContentLoaded', () => {
  initSlider();
});

// Sticky navigation: Intersection Observer API

const header = document.querySelector('.header');
const navHeight = nav.getBoundingClientRect().height;

const stickyNav = function (entries) {
  const [entry] = entries;

  if (!entry.isIntersecting) nav.classList.add('sticky');
  else nav.classList.remove('sticky');
};

const headerObserver = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  rootMargin: `${navHeight}px`,
});

headerObserver.observe(header);

// Event listener for the overlay/Hamburger menu
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  overlay.classList.toggle('open');
});

// Reveal Elements on scroll
const revealSection = function (entries, observer) {
  const [entry] = entries;
  if (!entry.isIntersecting) return;
  entry.target.classList.remove('section--hidden');
  observer.unobserve(entry.target);
};
const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.2,
});
sections.forEach(function (section) {
  sectionObserver.observe(section);
  section.classList.add('section--hidden');
});

// Smooth Scrolling
btn.addEventListener('click', function (e) {
  e.preventDefault();
  footer.scrollIntoView({ behavior: 'smooth' });
});

// Slider
const slider = function () {
  const slides = document.querySelectorAll('.slide');
  const btnLeft = document.querySelector('.slider-btn-left');
  const btnRight = document.querySelector('.slider-btn-right');
  const dotContainer = document.querySelector('.dots');

  let curSlide = 0;
  const maxSlide = slides.length;

  // Functions
  const createDots = function () {
    slides.forEach(function (_, i) {
      dotContainer.insertAdjacentHTML(
        'beforeend',
        `<button class="dots__dot" data-slide="${i}"></button>`
      );
    });
  };

  // Activate Dots
  const activateDot = function (slide) {
    document
      .querySelectorAll('.dots__dot')
      .forEach(dot => dot.classList.remove('dots__dot--active'));

    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add('dots__dot--active');
  };
  //  GoToSlide
  const goToSlide = function (slide) {
    slides.forEach(
      (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
    );
  };

  // Next slide
  const nextSlide = function () {
    if (curSlide === maxSlide - 1) {
      curSlide = 0;
    } else {
      curSlide++;
    }

    goToSlide(curSlide);
    activateDot(curSlide);
  };

  const prevSlide = function () {
    if (curSlide === 0) {
      curSlide = maxSlide - 1;
    } else {
      curSlide--;
    }
    goToSlide(curSlide);
    activateDot(curSlide);
  };

  const init = function () {
    goToSlide(0);
    createDots();
    activateDot(0);
  };
  init();

  // Event handlers
  btnRight.addEventListener('click', nextSlide);
  btnLeft.addEventListener('click', prevSlide);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') prevSlide();
    e.key === 'ArrowRight' && nextSlide();
  });

  dotContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('dots__dot')) {
      const { slide } = e.target.dataset;
      goToSlide(slide);
      activateDot(slide);
    }
  });
};
slider();

// Input field error

const checkInputField = function (e) {
  e.preventDefault();

  if (input.value.trim() === '') {
    errorSpan.textContent = 'Please provide an e-mail';
    input.style.border = '2px solid red';
    input.classList.add('red-placeholder');
  } else if (!validateEmail(input.value)) {
    input.value = 'Input a valid email';
    input.style.border = '2px solid red';
    input.style.placeholder = 'red';
    input.classList.add('red-placeholder');
  } else {
    errorSpan.textContent = '';
    input.placeholder = '';
    input.style.border = '';
    input.classList.remove('red-placeholder');
  }
};

// Enter key event handler
document.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') checkInputField(e);
});
inputBtn.addEventListener('click', checkInputField);

// Email validation
const validateEmail = function (email) {
  let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};
