// ============================================
// NEXASHOP — Shared UI Helpers
// ============================================

function renderSkeletons(container, count = 6) {
  container.innerHTML = Array.from({ length: count }, () => `
    <div class="skeleton-card">
      <div class="skeleton skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton skeleton-line w-40"></div>
        <div class="skeleton skeleton-line w-80"></div>
        <div class="skeleton skeleton-line w-60"></div>
      </div>
    </div>`).join('');
}

function renderProductCard(product) {
  const label = { clothes: 'Clothes', phones: 'Phones', pcs: 'PCs' }[product.category] || product.category;
  const safeProduct = JSON.stringify(product).replace(/'/g, "\\'").replace(/"/g, '&quot;');
  return `
    <article class="product-card" onclick="goToProduct(${product.id})">
      <div class="product-card__img-wrap">
        <img class="product-card__img" src="${product.image}" alt="${product.name}"
             width="400" height="300" loading="lazy"
             onerror="this.src='https://picsum.photos/seed/${product.id}/400/300'">
        <span class="product-card__badge">${label}</span>
      </div>
      <div class="product-card__body">
        <p class="product-card__category">${label}</p>
        <h3 class="product-card__name">${product.name}</h3>
        <p class="product-card__desc">${product.description}</p>
        <div class="product-card__footer">
          <span class="product-card__price">${formatPrice(product.price)}</span>
          <button class="btn btn-cta btn--sm"
            onclick="event.stopPropagation(); cart.add(${safeProduct},1); showToast('Added to cart!')">
            + Cart
          </button>
        </div>
      </div>
    </article>`;
}

function showToast(msg, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `position:fixed;bottom:var(--space-6);right:var(--space-6);z-index:9999;
      padding:var(--space-3) var(--space-5);border-radius:var(--radius-md);
      font-size:var(--text-sm);font-weight:600;font-family:var(--font-body);
      box-shadow:var(--shadow-lg);transition:all 300ms cubic-bezier(0.16,1,0.3,1);
      transform:translateY(20px);opacity:0;pointer-events:none;max-width:340px;`;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.background = type === 'error' ? 'var(--color-error)' : 'var(--color-success)';
  toast.style.color = 'white';
  toast.style.transform = 'translateY(0)';
  toast.style.opacity   = '1';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity   = '0';
  }, 3000);
}

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.navbar__mobile-toggle');
  const nav    = document.querySelector('.navbar__nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }
  document.getElementById('nav-logout')?.addEventListener('click', () => {
    authState.clearAuth();
    window.location.href = '../index.html';
  });
});
