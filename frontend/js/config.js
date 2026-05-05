// ============================================
// NEXASHOP — Global Config & API Helper
// ============================================
const API_BASE = 'http://localhost:4000/api';

// Generic fetch wrapper
async function apiFetch(endpoint, options = {}) {
  const token = authState.token;
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || data.errors?.[0]?.msg || 'Request failed');
  return data;
}

// Auth state (in-memory, no localStorage)
const authState = {
  token: null,
  user: null,
  setAuth(token, user) { this.token = token; this.user = user; updateNavAuth(); },
  clearAuth() { this.token = null; this.user = null; updateNavAuth(); },
  isLoggedIn() { return !!this.token; }
};

function updateNavAuth() {
  const loginLink    = document.getElementById('nav-login');
  const registerLink = document.getElementById('nav-register');
  const logoutBtn    = document.getElementById('nav-logout');
  const userLabel    = document.getElementById('nav-user');
  if (!loginLink) return;
  if (authState.isLoggedIn()) {
    loginLink.style.display = 'none';
    registerLink.style.display = 'none';
    if (logoutBtn)  logoutBtn.style.display  = 'inline-flex';
    if (userLabel) { userLabel.style.display = 'inline-flex'; userLabel.textContent = authState.user?.name || ''; }
  } else {
    loginLink.style.display    = 'inline-flex';
    registerLink.style.display = 'inline-flex';
    if (logoutBtn)  logoutBtn.style.display  = 'none';
    if (userLabel)  userLabel.style.display  = 'none';
  }
}

// Format price
function formatPrice(p) {
  return '$' + parseFloat(p).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Theme toggle logic (no localStorage — sandbox safe)
(function () {
  const html = document.documentElement;
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let theme = prefersDark ? 'dark' : 'light';
  html.setAttribute('data-theme', theme);
  document.addEventListener('click', e => {
    if (e.target.closest('[data-theme-toggle]')) {
      theme = theme === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', theme);
    }
  });
})();
