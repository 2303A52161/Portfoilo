document.addEventListener('DOMContentLoaded', () => {

  // Navbar scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.style.borderBottomColor = '#ddd';
    } else {
      navbar.style.borderBottomColor = '#eee';
    }
  });

  // Mobile toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // Fade-in on scroll
  const faders = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  faders.forEach(el => observer.observe(el));

  // Profile image fallback
  const profileImg = document.getElementById('profileImg');
  if (profileImg) {
    profileImg.addEventListener('error', () => {
      const fallback = document.createElement('div');
      fallback.style.cssText = 'width:180px;height:220px;border-radius:12px;background:#eee;display:flex;align-items:center;justify-content:center;';
      fallback.innerHTML = '<span style="font-size:2.5rem;font-weight:700;color:#bbb;">DT</span>';
      profileImg.replaceWith(fallback);
    });
  }

});
