/* ============================================
   RISHTA CARE — Antigravity Interactivity
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─────────── ANIMATION #1 — Floating Particles (Canvas) ───────────
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 70;

    function resizeCanvas() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }

    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height; // initial random y
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 10;
        this.radius = Math.random() * 2.5 + 0.8;
        this.speedY = Math.random() * 0.6 + 0.2;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
        // Color palette
        const colors = [
          'rgba(232, 67, 147,',  // primary pink
          'rgba(253, 121, 168,', // secondary coral
          'rgba(253, 203, 110,', // accent gold
          'rgba(255, 245, 228,', // cream
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        this.opacity -= 0.0008;
        if (this.y < -10 || this.opacity <= 0) {
          this.reset();
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animateParticles);
    }

    resizeCanvas();
    initParticles();
    animateParticles();

    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });
  }

  // ─────────── NAVBAR SCROLL EFFECT ───────────
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');

  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link tracking
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 200;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleNavScroll);

  // ─────────── HAMBURGER MENU ───────────
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // ─────────── ANIMATION #4 — Scroll Reveal ───────────
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ─────────── ANIMATION #5 — Parallax About Image ───────────
  const aboutImage = document.getElementById('aboutImage');
  if (aboutImage) {
    window.addEventListener('scroll', () => {
      const rect = aboutImage.getBoundingClientRect();
      const windowH = window.innerHeight;
      if (rect.top < windowH && rect.bottom > 0) {
        const progress = (windowH - rect.top) / (windowH + rect.height);
        const yShift = (progress - 0.5) * 40;
        aboutImage.style.transform = `translateY(${yShift}px)`;
      }
    });
  }

  // ─────────── ANIMATION #7 — Counter Roll-Up ───────────
  const statNumbers = document.querySelectorAll('.stat-number');
  let counterStarted = false;

  function animateCounters() {
    statNumbers.forEach(num => {
      const target = parseInt(num.getAttribute('data-target'));
      const duration = 2000;
      const start = performance.now();

      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        num.textContent = current.toLocaleString() + (target > 100 ? '+' : target === 98 ? '%' : '+');
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          // final value with suffix
          if (target === 98) {
            num.textContent = '98%';
          } else {
            num.textContent = target.toLocaleString() + '+';
          }
        }
      }

      requestAnimationFrame(step);
    });
  }

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counterStarted) {
          counterStarted = true;
          animateCounters();
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  }

  // ─────────── TESTIMONIAL CAROUSEL ───────────
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');

  if (track && prevBtn && nextBtn) {
    let currentSlide = 0;
    let autoPlayTimer;

    function getCardsPerView() {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 992) return 2;
      return 3;
    }

    function getTotalSlides() {
      const cards = track.children.length;
      const perView = getCardsPerView();
      return Math.max(cards - perView + 1, 1);
    }

    function updateCarousel() {
      const perView = getCardsPerView();
      const gap = 28;
      const cardWidth = track.children[0].offsetWidth + gap;
      const maxSlide = getTotalSlides() - 1;
      currentSlide = Math.min(currentSlide, maxSlide);
      currentSlide = Math.max(currentSlide, 0);
      track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
    }

    function nextSlide() {
      const maxSlide = getTotalSlides() - 1;
      currentSlide = currentSlide >= maxSlide ? 0 : currentSlide + 1;
      updateCarousel();
    }

    function prevSlide() {
      const maxSlide = getTotalSlides() - 1;
      currentSlide = currentSlide <= 0 ? maxSlide : currentSlide - 1;
      updateCarousel();
    }

    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoPlay();
    });

    function startAutoPlay() {
      autoPlayTimer = setInterval(nextSlide, 4000);
    }

    function resetAutoPlay() {
      clearInterval(autoPlayTimer);
      startAutoPlay();
    }

    startAutoPlay();

    window.addEventListener('resize', () => {
      updateCarousel();
    });
  }

  // ─────────── CONTACT FORM ───────────
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = '✦ Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        contactForm.reset();
      }, 3000);
    });
  }

  // ─────────── CHATBOT WIDGET TOGGLE ───────────
  const chatbotWidget = document.getElementById('chatbotWidget');
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotClose = document.getElementById('chatbotClose');
  const chatbotIcon = document.getElementById('chatbotIcon');

  if (chatbotToggle && chatbotWidget) {
    chatbotToggle.addEventListener('click', () => {
      const isOpen = chatbotWidget.classList.toggle('open');
      chatbotIcon.textContent = isOpen ? '✕' : '💬';
      // Hide the pulse dot when chat is open
      const pulse = chatbotToggle.querySelector('.chatbot-toggle-pulse');
      if (pulse) pulse.style.display = isOpen ? 'none' : 'block';
    });

    if (chatbotClose) {
      chatbotClose.addEventListener('click', () => {
        chatbotWidget.classList.remove('open');
        chatbotIcon.textContent = '💬';
        const pulse = chatbotToggle.querySelector('.chatbot-toggle-pulse');
        if (pulse) pulse.style.display = 'block';
      });
    }

    // Close chatbot when clicking outside the widget
    document.addEventListener('click', (e) => {
      if (!chatbotWidget.contains(e.target) && chatbotWidget.classList.contains('open')) {
        chatbotWidget.classList.remove('open');
        chatbotIcon.textContent = '💬';
        const pulse = chatbotToggle.querySelector('.chatbot-toggle-pulse');
        if (pulse) pulse.style.display = 'block';
      }
    });
  }

  // ─────────── SMOOTH SCROLL (fallback) ───────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
