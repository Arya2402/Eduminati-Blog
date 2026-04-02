/* ===========================
   SCROLL REVEAL
=========================== */
const sections = document.querySelectorAll('.section');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.08,
  rootMargin: '0px 0px -60px 0px'
});

sections.forEach(section => revealObserver.observe(section));

/* ===========================
   STAT COUNTER ANIMATION
=========================== */
function animateCount(el, target, duration = 1600) {
  const start = performance.now();
  const isLarge = target > 1000;

  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    el.textContent = isLarge
      ? current.toLocaleString('en-IN')
      : current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = isLarge
        ? target.toLocaleString('en-IN')
        : target;
    }
  };

  requestAnimationFrame(update);
}

const statBar = document.getElementById('statBar');
let statsAnimated = false;

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        animateCount(el, target);
      });
    }
  });
}, { threshold: 0.4 });

if (statBar) statObserver.observe(statBar);

/* ===========================
   CARD HOVER DEPTH
=========================== */
document.querySelectorAll('.school-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 3}deg) rotateX(${-y * 2}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
    setTimeout(() => {
      card.style.transition = '';
    }, 400);
  });
});

/* ===========================
   MASTHEAD PARALLAX
=========================== */
const masthead = document.querySelector('.masthead');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight && masthead) {
    masthead.style.setProperty('--parallax-offset', `${scrolled * 0.2}px`);
    const headline = masthead.querySelector('.main-headline');
    if (headline) {
      headline.style.transform = `translateY(${scrolled * 0.15}px)`;
      headline.style.opacity = 1 - scrolled / (window.innerHeight * 0.7);
    }
  }
}, { passive: true });

/* ===========================
   STAGGERED SECTION CHILDREN
=========================== */
function staggerChildren(section) {
  const children = section.querySelectorAll(
    '.school-card, .decision-block, .timeline-item, .logistics-item'
  );
  children.forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.07}s`;
  });
}

sections.forEach(section => staggerChildren(section));

/* ===========================
   MASTHEAD INTRO ANIMATION
=========================== */
window.addEventListener('DOMContentLoaded', () => {
  const headline = document.querySelector('.main-headline');
  const deck = document.querySelector('.deck');
  const mastheadTop = document.querySelector('.masthead-top');

  if (mastheadTop) {
    mastheadTop.style.opacity = '0';
    mastheadTop.style.transform = 'translateY(-12px)';
    mastheadTop.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    setTimeout(() => {
      mastheadTop.style.opacity = '1';
      mastheadTop.style.transform = 'translateY(0)';
    }, 200);
  }

  if (headline) {
    headline.style.opacity = '0';
    headline.style.transform = 'translateY(20px)';
    headline.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    setTimeout(() => {
      headline.style.opacity = '1';
      headline.style.transform = 'translateY(0)';
    }, 400);
  }

  if (deck) {
    deck.style.opacity = '0';
    deck.style.transform = 'translateY(14px)';
    deck.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    setTimeout(() => {
      deck.style.opacity = '1';
      deck.style.transform = 'translateY(0)';
    }, 750);
  }
});
