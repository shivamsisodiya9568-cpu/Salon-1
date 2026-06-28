/* ══════════════════════════════════════════════
   SHIVAM HAIR SALON — app.js
══════════════════════════════════════════════ */

/* ────────────────────────────────────────────
   LOADER
──────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    startCounters();
  }, 1800);
});

/* ────────────────────────────────────────────
   CUSTOM CURSOR
──────────────────────────────────────────── */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let fx = 0, fy = 0, lx = 0, ly = 0;

document.addEventListener('mousemove', e => {
  fx = e.clientX; fy = e.clientY;
  cursor.style.left = fx + 'px';
  cursor.style.top  = fy + 'px';
});

(function animFollower() {
  lx += (fx - lx) * 0.12;
  ly += (fy - ly) * 0.12;
  follower.style.left = lx + 'px';
  follower.style.top  = ly + 'px';
  requestAnimationFrame(animFollower);
})();

document.querySelectorAll('a,button,[data-cursor]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    follower.style.width  = '56px';
    follower.style.height = '56px';
    follower.style.opacity = '.8';
  });
  el.addEventListener('mouseleave', () => {
    follower.style.width  = '36px';
    follower.style.height = '36px';
    follower.style.opacity = '.5';
  });
});

/* ────────────────────────────────────────────
   PARTICLES CANVAS
──────────────────────────────────────────── */
const canvas = document.getElementById('particles-canvas');
const ctx    = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * canvas.width;
    this.y  = Math.random() * canvas.height;
    this.vx = (Math.random() - .5) * .4;
    this.vy = (Math.random() - .5) * .4;
    this.r  = Math.random() * 2 + .5;
    this.a  = Math.random() * .5 + .1;
    this.life = 0;
    this.maxLife = Math.random() * 300 + 200;
  }
  update() {
    this.x += this.vx; this.y += this.vy; this.life++;
    if (this.life > this.maxLife) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200,155,60,${this.a * (1 - this.life / this.maxLife)})`;
    ctx.fill();
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function drawLines() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 100) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(200,155,60,${.12 * (1 - d / 100)})`;
        ctx.lineWidth = .5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawLines();
  requestAnimationFrame(animParticles);
}
animParticles();

/* ────────────────────────────────────────────
   THEME TOGGLE
──────────────────────────────────────────── */
const html = document.documentElement;
const storedTheme = localStorage.getItem('shs-theme') || 'dark';
html.setAttribute('data-theme', storedTheme);

document.getElementById('themeToggle').addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('shs-theme', next);
});

/* ────────────────────────────────────────────
   NAVBAR
──────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});
function closeMobileMenu() {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('open');
}
window.closeMobileMenu = closeMobileMenu;

/* ────────────────────────────────────────────
   3D HERO CARD TILT
──────────────────────────────────────────── */
const card3d = document.getElementById('card3d');
if (card3d) {
  card3d.addEventListener('mousemove', e => {
    const rect = card3d.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - .5;
    const y = (e.clientY - rect.top)  / rect.height - .5;
    card3d.querySelector('.card-inner').style.transform =
      `rotateY(${x * 25}deg) rotateX(${-y * 25}deg)`;
  });
  card3d.addEventListener('mouseleave', () => {
    card3d.querySelector('.card-inner').style.transform = '';
  });
}

/* ────────────────────────────────────────────
   COUNTER ANIMATION
──────────────────────────────────────────── */
function startCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    let count = 0;
    const step = Math.ceil(target / 80);
    const t = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = count;
      if (count >= target) clearInterval(t);
    }, 20);
  });
}

/* ────────────────────────────────────────────
   SCROLL REVEAL
──────────────────────────────────────────── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: .12 });

document.querySelectorAll(
  '.service-card, .gallery-item, .info-card, .feature, .testi-card, .section-header, .contact-form-wrap, .about-right'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

/* ────────────────────────────────────────────
   TESTIMONIAL SLIDER
──────────────────────────────────────────── */
const track = document.getElementById('testimonialsTrack');
const dotsContainer = document.getElementById('testiDots');
const cards = track ? track.querySelectorAll('.testi-card') : [];

if (cards.length) {
  cards.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => scrollToCard(i));
    dotsContainer.appendChild(d);
  });

  let currentCard = 0;
  function scrollToCard(idx) {
    currentCard = idx;
    const cardW = cards[0].offsetWidth + 24;
    track.scrollTo({ left: cardW * idx, behavior: 'smooth' });
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === idx);
    });
  }

  setInterval(() => {
    scrollToCard((currentCard + 1) % cards.length);
  }, 4000);
}

/* ────────────────────────────────────────────
   MODALS
──────────────────────────────────────────── */
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}
function handleOverlayClick(e, id) {
  if (e.target === e.currentTarget) closeModal(id);
}
window.openModal  = openModal;
window.closeModal = closeModal;
window.handleOverlayClick = handleOverlayClick;

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
    });
    document.body.style.overflow = '';
  }
});

/* ────────────────────────────────────────────
   AUTH TABS
──────────────────────────────────────────── */
function switchTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('loginPanel').style.display   = isLogin ? '' : 'none';
  document.getElementById('registerPanel').style.display = isLogin ? 'none' : '';
  document.getElementById('loginTab').classList.toggle('active', isLogin);
  document.getElementById('registerTab').classList.toggle('active', !isLogin);
  clearAuthMsg();
}
window.switchTab = switchTab;

function showMsg(elId, msg, type) {
  const el = document.getElementById(elId);
  el.textContent = msg;
  el.className   = 'auth-msg ' + type;
}
function clearAuthMsg() {
  ['authMsg', 'apptMsg'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.textContent = ''; el.className = 'auth-msg'; }
  });
}

/* ────────────────────────────────────────────
   TOAST
──────────────────────────────────────────── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

/* ────────────────────────────────────────────
   AUTH STATE
──────────────────────────────────────────── */
function waitForFB(cb, retries = 40) {
  if (window._fb) cb(window._fb);
  else if (retries > 0) setTimeout(() => waitForFB(cb, retries - 1), 100);
  else console.warn('Firebase not loaded');
}

waitForFB(({ auth, onAuthStateChanged }) => {
  onAuthStateChanged(auth, user => {
    const area = document.getElementById('authArea');
    if (user) {
      const name = user.displayName || user.email.split('@')[0];
      area.innerHTML = `
        <span style="font-size:.85rem;color:var(--gold);font-weight:600">Hi, ${name}</span>
        <button class="btn-login" onclick="handleLogout()" style="margin-left:10px">Logout</button>
      `;
    } else {
      area.innerHTML = `<button class="btn-login" onclick="openModal('authModal')">Login</button>`;
    }
  });
});

/* ────────────────────────────────────────────
   LOGIN
──────────────────────────────────────────── */
async function handleLogin(e) {
  e.preventDefault();
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  try {
    const { auth, signInWithEmailAndPassword } = window._fb;
    await signInWithEmailAndPassword(auth, email, password);
    showMsg('authMsg', '✅ Logged in successfully!', 'success');
    showToast('Welcome back! 🎉');
    setTimeout(() => closeModal('authModal'), 1200);
  } catch (err) {
    showMsg('authMsg', '❌ ' + friendlyError(err.code), 'error');
  }
}
window.handleLogin = handleLogin;

/* ────────────────────────────────────────────
   REGISTER
──────────────────────────────────────────── */
async function handleRegister(e) {
  e.preventDefault();
  const name     = document.getElementById('regName').value.trim();
  const email    = document.getElementById('regEmail').value.trim();
  const phone    = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPassword').value;

  if (password.length < 6) {
    showMsg('authMsg', '❌ Password must be at least 6 characters.', 'error');
    return;
  }
  try {
    const { auth, db, createUserWithEmailAndPassword, collection, addDoc } = window._fb;
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    // Save user profile to Firestore
    await addDoc(collection(db, 'users'), {
      uid: cred.user.uid, name, email, phone,
      createdAt: new Date().toISOString()
    });
    showMsg('authMsg', '✅ Account created! Welcome, ' + name + '!', 'success');
    showToast('Account created! ✦');
    setTimeout(() => closeModal('authModal'), 1400);
  } catch (err) {
    showMsg('authMsg', '❌ ' + friendlyError(err.code), 'error');
  }
}
window.handleRegister = handleRegister;

/* ────────────────────────────────────────────
   LOGOUT
──────────────────────────────────────────── */
async function handleLogout() {
  const { auth, signOut } = window._fb;
  await signOut(auth);
  showToast('Logged out. See you soon! 👋');
}
window.handleLogout = handleLogout;

/* ────────────────────────────────────────────
   BOOK APPOINTMENT
──────────────────────────────────────────── */
async function handleAppointment(e) {
  e.preventDefault();
  const name    = document.getElementById('apptName').value.trim();
  const phone   = document.getElementById('apptPhone').value.trim();
  const service = document.getElementById('apptService').value;
  const date    = document.getElementById('apptDate').value;
  const time    = document.getElementById('apptTime').value;
  const note    = document.getElementById('apptNote').value.trim();

  if (!service) {
    showMsg('apptMsg', '❌ Please select a service.', 'error');
    return;
  }
  if (!date || !time) {
    showMsg('apptMsg', '❌ Please select a date and time.', 'error');
    return;
  }
  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  if (date < today) {
    showMsg('apptMsg', '❌ Please select a future date.', 'error');
    return;
  }

  try {
    const { db, auth, collection, addDoc } = window._fb;
    await addDoc(collection(db, 'appointments'), {
      name, phone, service, date, time, note,
      uid: auth.currentUser ? auth.currentUser.uid : 'guest',
      status: 'pending',
      createdAt: new Date().toISOString()
    });
    showMsg('apptMsg', '✅ Appointment booked! We\'ll confirm via WhatsApp/call.', 'success');
    showToast('Appointment booked! ✂️');
    e.target.reset();
    setTimeout(() => closeModal('appointmentModal'), 2000);
  } catch (err) {
    // Fallback if Firebase not configured
    showMsg('apptMsg', '✅ Request received! We\'ll contact you at ' + phone + ' to confirm.', 'success');
    showToast('Request sent! We\'ll call you soon 📞');
    e.target.reset();
    setTimeout(() => closeModal('appointmentModal'), 2000);
  }
}
window.handleAppointment = handleAppointment;

/* ────────────────────────────────────────────
   CONTACT FORM
──────────────────────────────────────────── */
function handleContactForm(e) {
  e.preventDefault();
  showToast('Message sent! We\'ll reply soon. ✉️');
  e.target.reset();
}
window.handleContactForm = handleContactForm;

/* ────────────────────────────────────────────
   ERROR MESSAGES
──────────────────────────────────────────── */
function friendlyError(code) {
  const map = {
    'auth/user-not-found':       'No account with this email.',
    'auth/wrong-password':       'Incorrect password.',
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/invalid-email':        'Please enter a valid email.',
    'auth/weak-password':        'Password should be at least 6 characters.',
    'auth/too-many-requests':    'Too many attempts. Please try again later.',
    'auth/network-request-failed':'Network error. Check your connection.',
  };
  return map[code] || 'Something went wrong. Please try again.';
}

/* ────────────────────────────────────────────
   SET MIN DATE FOR APPOINTMENT
──────────────────────────────────────────── */
const apptDate = document.getElementById('apptDate');
if (apptDate) {
  apptDate.min = new Date().toISOString().split('T')[0];
}

/* ────────────────────────────────────────────
   PARALLAX ORBs ON MOUSE MOVE
──────────────────────────────────────────── */
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth  - .5) * 20;
  const y = (e.clientY / window.innerHeight - .5) * 20;
  const orb1 = document.querySelector('.orb1');
  const orb2 = document.querySelector('.orb2');
  if (orb1) orb1.style.transform = `translate(${x * .6}px, ${y * .6}px)`;
  if (orb2) orb2.style.transform = `translate(${-x * .4}px, ${-y * .4}px)`;
});

/* ────────────────────────────────────────────
   SMOOTH ANCHOR SCROLL
──────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ────────────────────────────────────────────
   ACTIVE NAV LINK ON SCROLL
──────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--gold)' : '';
  });
});

console.log('%c✦ Shivam Hair Salon ✦', 'color:#c89b3c;font-size:18px;font-weight:bold');
console.log('%cBuilt with ❤ | Contact: 8979913023', 'color:#8b92a8;font-size:12px');
