// ============================================
// NEXASHOP — Auth Page Logic
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const loginForm    = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();
      const email    = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      let valid = true;
      if (!email || !isValidEmail(email)) { showFieldError('email-error', 'Valid email required.'); valid = false; }
      if (!password)                       { showFieldError('password-error', 'Password required.'); valid = false; }
      if (!valid) return;
      const btn = loginForm.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Signing in…';
      try {
        const data = await apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
        authState.setAuth(data.token, data.user);
        showAlert('login-alert', 'Login successful! Redirecting…', 'success');
        setTimeout(() => { window.location.href = '../index.html'; }, 1000);
      } catch (err) {
        showAlert('login-alert', err.message, 'error');
        btn.disabled = false; btn.textContent = 'Sign In →';
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();
      const name     = document.getElementById('name').value.trim();
      const email    = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const confirm  = document.getElementById('confirm').value;
      let valid = true;
      if (!name || name.length < 2)  { showFieldError('name-error', 'Name must be at least 2 characters.'); valid = false; }
      if (!isValidEmail(email))       { showFieldError('email-error', 'Valid email required.'); valid = false; }
      if (password.length < 6)        { showFieldError('password-error', 'Password must be at least 6 characters.'); valid = false; }
      if (password !== confirm)       { showFieldError('confirm-error', 'Passwords do not match.'); valid = false; }
      if (!valid) return;
      const btn = registerForm.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Creating account…';
      try {
        const data = await apiFetch('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
        authState.setAuth(data.token, data.user);
        showAlert('register-alert', 'Account created! Redirecting…', 'success');
        setTimeout(() => { window.location.href = '../index.html'; }, 1000);
      } catch (err) {
        showAlert('register-alert', err.message, 'error');
        btn.disabled = false; btn.textContent = 'Create Account →';
      }
    });
  }
});

function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function showFieldError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.classList.add('visible'); }
}
function clearErrors() {
  document.querySelectorAll('.form-error').forEach(e => { e.textContent = ''; e.classList.remove('visible'); });
  document.querySelectorAll('.form-input').forEach(e => e.classList.remove('error'));
}
function showAlert(id, msg, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.className = `alert alert-${type}`;
  el.style.display = 'flex';
}
