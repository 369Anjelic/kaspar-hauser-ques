// ========== ACCORDION FUNCTIONALITY ==========
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
  header.addEventListener('click', () => {
    const isActive = header.classList.contains('active');

    // Close all accordions
    accordionHeaders.forEach(h => {
      h.classList.remove('active');
      h.nextElementSibling.classList.remove('active');
    });

    // Open clicked accordion if it wasn't active
    if (!isActive) {
      header.classList.add('active');
      header.nextElementSibling.classList.add('active');
    }
  });
});

// ========== DOWNLOAD BUTTONS ==========
const downloadBtns = document.querySelectorAll('[id^="download-"]');

downloadBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const platform = e.target.id.replace('download-', '');
    handleDownload(platform);
  });
});

function handleDownload(platform) {
  const urls = {
    ios: 'https://apps.apple.com',
    android: 'https://play.google.com'
  };

  if (urls[platform]) {
    window.open(urls[platform], '_blank');
    console.log(`Redirecting to ${platform} store...`);
  }
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.step-box, .feature-card, .testimonial-card').forEach(el => {
  observer.observe(el);
});

// ========== SCROLL ANIMATIONS ==========
window.addEventListener('scroll', () => {
  const scrollHint = document.querySelector('.scroll-hint');
  if (scrollHint && window.scrollY > 50) {
    scrollHint.style.opacity = '0';
    scrollHint.style.pointerEvents = 'none';
  } else if (scrollHint) {
    scrollHint.style.opacity = '1';
    scrollHint.style.pointerEvents = 'auto';
  }
});

// ========== NAVBAR EFFECTS ==========
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > 100) {
    header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }

  lastScrollTop = scrollTop;
});

// ========== LAZY LOAD IMAGES ==========
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========== PAGE LOAD ==========
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Kaspar Hauser Quest Homepage loaded!');

  // Add smooth animations
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease-in';

  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 10);

  // Track page metrics
  console.log(`📊 User Agent: ${navigator.userAgent}`);
  console.log(`⏱️ Page Load Time: ${performance.now().toFixed(2)}ms`);
});

// ========== HERO SECTION PARALLAX EFFECT ==========
const hero = document.querySelector('.hero');

if (hero) {
  window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
  });
}

// ========== BUTTON RIPPLE EFFECT ==========
document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// ========== PERFORMANCE MONITORING ==========
window.addEventListener('load', () => {
  const perfData = window.performance.timing;
  const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;

  console.log(`🚀 Total Page Load Time: ${pageLoadTime}ms`);

  if (pageLoadTime > 3000) {
    console.warn('⚠️ Page load time > 3 seconds');
  }
});

// ========== KEYBOARD NAVIGATION ==========
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Close any modals if needed
    console.log('Esc key pressed');
  }
});

// ========== CONSOLE MESSAGE ==========
console.log(`
  🎭 KASPAR HAUSER QUEST
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Das größte Geheimnis Deutschlands
  wird zum interaktiven Abenteuer
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  🚀 Status: LIVE
  📍 Location: Nürnberg
  🎮 Players: Ready

  Made with ❤️ by Unwritten Studio
`);
