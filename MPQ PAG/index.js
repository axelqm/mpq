document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  
  if (header) {
    window.addEventListener('scroll', () => {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      });
    });
  }

  const burger = document.querySelector('.mobile-burger');
  const menuOverlay = document.querySelector('.mobile-menu-overlay');
  const links = document.querySelectorAll('.mobile-nav-links a');
  const body = document.body;

  const closeMenu = () => {
    menuOverlay.classList.remove('active');
    burger.classList.remove('toggle');
    body.style.overflow = '';
  };

  const toggleMenu = () => {
    const isActive = menuOverlay.classList.contains('active');
    
    if (isActive) {
      closeMenu();
    } else {
      menuOverlay.classList.add('active');
      burger.classList.add('toggle');
      body.style.overflow = 'hidden';
    }
  };

  if (burger) {
    burger.addEventListener('click', toggleMenu);
    
    links.forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    if (menuOverlay) {
      menuOverlay.addEventListener('click', (e) => {
        if (e.target === menuOverlay) {
          closeMenu();
        }
      });
    }
  }

  const counters = document.querySelectorAll('.counter');
  const animationDuration = 2000;

  const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const startTime = performance.now();
    
    const updateCount = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / animationDuration, 1);
      
      const easeOut = 1 - Math.pow(1 - progress, 3); 
      
      const currentCount = Math.floor(easeOut * target);
      
      if (currentCount < target) {
        counter.innerText = currentCount;
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target + (target > 100 ? '+' : '');
      }
    };
    
    requestAnimationFrame(updateCount);
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  const reveals = document.querySelectorAll('.firm-text, .firm-img, .service-item');

  reveals.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
    el.style.willChange = "opacity, transform";
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        observer.unobserve(el);
      }
    });
  }, {
    root: null,
    threshold: 0.15,
    rootMargin: "0px"
  });

  reveals.forEach(el => revealObserver.observe(el));
});