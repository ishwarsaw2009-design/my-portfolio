/**
 * ==========================================================================
 * FUTURISTIC 3D ANIMATED PORTFOLIO SCRIPT (2026 EDITION)
 * Developer: Ishwar Saw | Full Stack Developer
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initThreeJS();
  initCustomCursor();
  initHeaderScroll();
  initMobileNav();
  initScrollReveals();
  init3DTilt();
  initSkillFilters();
  initProjectModals();
  initContactForm();
});

/* ==========================================================================
   1. THREE.JS 3D WEBGL HERO SCENE ENGINE
   ========================================================================== */
function initThreeJS() {
  const canvas = document.getElementById('canvas-3d');
  if (!canvas || typeof THREE === 'undefined') return;

  // Check reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 18;
  camera.position.y = 0;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Central Futuristic 3D Object Group
  const heroGroup = new THREE.Group();
  scene.add(heroGroup);

  // Outer Glossy Wireframe Torus Knot
  const torusGeometry = new THREE.TorusKnotGeometry(5.2, 1.4, 120, 16, 2, 3);
  const torusMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x00f2fe,
    wireframe: true,
    emissive: 0x002c3e,
    roughness: 0.2,
    metalness: 0.8,
    transparent: true,
    opacity: 0.65
  });
  const torusMesh = new THREE.Mesh(torusGeometry, torusMaterial);
  heroGroup.add(torusMesh);

  // Inner Glowing Pulse Core (Icosahedron)
  const coreGeometry = new THREE.IcosahedronGeometry(2.8, 2);
  const coreMaterial = new THREE.MeshStandardMaterial({
    color: 0x7928ca,
    emissive: 0x4facfe,
    emissiveIntensity: 0.6,
    roughness: 0.1,
    metalness: 0.9,
    wireframe: false
  });
  const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
  heroGroup.add(coreMesh);

  // Orbiting Tech Ring
  const ringGeometry = new THREE.RingGeometry(8, 8.2, 64);
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0x00f2fe,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.3
  });
  const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
  ringMesh.rotation.x = Math.PI / 3;
  heroGroup.add(ringMesh);

  // Floating Particle Field
  const particleCount = prefersReducedMotion ? 150 : 600;
  const particlesGeometry = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);
  const particleScales = new Float32Array(particleCount);

  for (let i = 0; i < particleCount * 3; i += 3) {
    particlePositions[i] = (Math.random() - 0.5) * 60;
    particlePositions[i + 1] = (Math.random() - 0.5) * 60;
    particlePositions[i + 2] = (Math.random() - 0.5) * 60;
    particleScales[i / 3] = Math.random();
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

  const particleMaterial = new THREE.PointsMaterial({
    color: 0x00f2fe,
    size: 0.25,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
  });

  const particleSystem = new THREE.Points(particlesGeometry, particleMaterial);
  scene.add(particleSystem);

  // Lighting System
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambientLight);

  const pointLightCyan = new THREE.PointLight(0x00f2fe, 3, 50);
  pointLightCyan.position.set(10, 10, 10);
  scene.add(pointLightCyan);

  const pointLightViolet = new THREE.PointLight(0x7928ca, 3, 50);
  pointLightViolet.position.set(-10, -10, -10);
  scene.add(pointLightViolet);

  // Mouse Parallax Raycasting Target
  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentMouseX = 0;
  let currentMouseY = 0;

  window.addEventListener('mousemove', (event) => {
    targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2;
  });

  // Scroll Camera Depth Target
  let scrollY = 0;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  });

  // Animation Loop
  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    if (!prefersReducedMotion) {
      // Rotate 3D Objects
      torusMesh.rotation.x = elapsedTime * 0.15;
      torusMesh.rotation.y = elapsedTime * 0.2;
      coreMesh.rotation.y = -elapsedTime * 0.3;
      coreMesh.rotation.z = elapsedTime * 0.1;
      ringMesh.rotation.z = elapsedTime * 0.05;
      particleSystem.rotation.y = elapsedTime * 0.03;

      // Mouse Lerp Smooth Parallax
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      heroGroup.rotation.y = currentMouseX * 0.4;
      heroGroup.rotation.x = -currentMouseY * 0.4;

      // Scroll-based camera translation
      camera.position.z = 18 + scrollY * 0.008;
      camera.position.y = -scrollY * 0.005;
    }

    renderer.render(scene, camera);
  }

  animate();

  // Resize Handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

/* ==========================================================================
   2. CUSTOM MAGNETIC CURSOR
   ========================================================================== */
function initCustomCursor() {
  const dot = document.createElement('div');
  dot.classList.add('custom-cursor-dot');
  const ring = document.createElement('div');
  ring.classList.add('custom-cursor-ring');

  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function renderCursorRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(renderCursorRing);
  }
  renderCursorRing();

  // Hover scale trigger on clickable elements
  const hoverElements = document.querySelectorAll('a, button, .glass-card, input, textarea');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovered'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovered'));
  });
}

/* ==========================================================================
   3. HEADER STICKY & SCROLLED STATE
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   4. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNav() {
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

/* ==========================================================================
   5. INTERSECTION OBSERVER SCROLL REVEALS
   ========================================================================== */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('active');
          // Trigger skill progress bar fill if inside a skill card
          const progressBar = entry.target.querySelector('.skill-progress-fill');
          if (progressBar) {
            const targetWidth = progressBar.getAttribute('data-progress') || '85%';
            progressBar.style.width = targetWidth;
          }
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   6. 3D CARD PERSPECTIVE TILT
   ========================================================================== */
function init3DTilt() {
  const tiltCards = document.querySelectorAll('.tilt-card');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
}

/* ==========================================================================
   7. SKILL CATEGORY FILTER
   ========================================================================== */
function initSkillFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => card.style.opacity = '1', 50);
        } else {
          card.style.opacity = '0';
          setTimeout(() => card.style.display = 'none', 300);
        }
      });
    });
  });
}

/* ==========================================================================
   8. INTERACTIVE PROJECT MODAL OVERLAY
   ========================================================================== */
const projectData = {
  shopkart: {
    title: 'ShopKart — E-Commerce Website',
    subtitle: 'Modern & Responsive Online Store Platform',
    image: 'images/shopkart.png',
    desc: 'ShopKart is an e-commerce platform engineered with dynamic product catalog views, sleek responsive UI layouts, interactive shopping workflow, and optimized user experience.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    live: 'https://ishwarsaw2009-design.github.io/shopkart/',
    github: 'https://github.com/ishwarsaw2009-design'
  },
  expenseguard: {
    title: 'ExpenseGuard AI – Smart Expense Tracker',
    subtitle: 'AI-Powered Smart Expense Management Platform',
    image: 'images/expenseguard.png',
    desc: 'ExpenseGuard AI is a smart expense management platform designed to help users track, organize, and understand their expenses with an intuitive and modern interface.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'AI', 'GitHub Pages'],
    live: 'https://ishwarsaw2009-design.github.io/ExpenseGuard-AI/',
    github: 'https://github.com/ishwarsaw2009-design'
  },
  portfolio: {
    title: 'Personal Portfolio Website',
    subtitle: '3D WebGL Futuristic Developer Showcase',
    image: 'images/shopkart.png',
    desc: 'An immersive 3D developer portfolio built with Three.js, glassmorphic UI tokens, custom magnetic cursor mechanics, scroll-triggered reveal animations, and clean responsive layout.',
    tech: ['HTML5', 'CSS3', 'Three.js', 'JavaScript ES6+', 'GSAP'],
    live: 'index.html',
    github: 'https://github.com/ishwarsaw2009-design'
  },
  calculator: {
    title: 'Calculator Application',
    subtitle: 'Intuitive Arithmetic Web Application',
    image: 'images/shopkart.png',
    desc: 'A feature-packed web calculator application featuring basic and advanced mathematical calculations, smooth button feedback, history memory, and accessible keyboard navigation.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    live: '#',
    github: 'https://github.com/ishwarsaw2009-design'
  }
};

function initProjectModals() {
  const modalOverlay = document.getElementById('project-modal');
  if (!modalOverlay) return;

  const modalTitle = modalOverlay.querySelector('.modal-title');
  const modalSubtitle = modalOverlay.querySelector('.modal-subtitle');
  const modalDesc = modalOverlay.querySelector('.modal-desc');
  const modalTech = modalOverlay.querySelector('.modal-tech');
  const modalLive = modalOverlay.querySelector('.modal-live');
  const modalGithub = modalOverlay.querySelector('.modal-github');
  const closeBtn = modalOverlay.querySelector('.modal-close');

  document.querySelectorAll('[data-project-trigger]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const key = btn.getAttribute('data-project-trigger');
      const data = projectData[key];

      if (data) {
        modalTitle.textContent = data.title;
        modalSubtitle.textContent = data.subtitle;
        modalDesc.textContent = data.desc;
        modalLive.href = data.live;
        modalGithub.href = data.github;

        modalTech.innerHTML = data.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

/* ==========================================================================
   9. INTERACTIVE CONTACT FORM & TOAST NOTIFICATION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending... ⏳';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Message Sent! ✨';
      showToast('Thank you! Your message has been sent successfully.');
      form.reset();

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
      }, 3000);
    }, 1200);
  });
}

function showToast(message) {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.classList.add('toast-container');
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.classList.add('toast');
  toast.innerHTML = `<span>🚀</span> <span>${message}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
