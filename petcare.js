const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('#site-search');
const productCards = [...document.querySelectorAll('.product-card')];
const searchFeedback = document.querySelector('.search-feedback');
const cartButtons = document.querySelectorAll('.add-to-cart');
const toast = document.querySelector('.toast');
let toastTimeout;

const closeMenu = () => {
  mainNav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
};

menuButton.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  searchForm.classList.remove('is-open');
});

mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

const filterProducts = () => {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  productCards.forEach(card => {
    const matches = card.dataset.name.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visible += 1;
  });
  searchFeedback.textContent = query && visible === 0
    ? 'No products found. Try another search.'
    : query
      ? `${visible} product${visible === 1 ? '' : 's'} found.`
      : '';
};

searchInput.addEventListener('input', filterProducts);
searchForm.querySelector('button').addEventListener('click', event => {
  if (!window.matchMedia('(max-width: 700px)').matches || searchForm.classList.contains('is-open')) return;
  event.preventDefault();
  searchForm.classList.add('is-open');
  searchInput.focus();
});
searchForm.addEventListener('submit', event => {
  event.preventDefault();
  filterProducts();
  document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
  searchInput.blur();
});
searchInput.addEventListener('focus', () => {
  if (window.matchMedia('(max-width: 700px)').matches) {
    searchForm.classList.add('is-open');
    closeMenu();
  }
});
document.addEventListener('click', event => {
  if (!searchForm.contains(event.target) && window.matchMedia('(max-width: 700px)').matches) {
    searchForm.classList.remove('is-open');
  }
});

const showToast = message => {
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('is-visible'), 2600);
};

let cartCount = 0;
cartButtons.forEach(button => {
  button.addEventListener('click', () => {
    cartCount += 1;
    button.textContent = `Added to basket (${cartCount})`;
    button.setAttribute('aria-label', `${button.dataset.product} added to basket. ${cartCount} items added.`);
    showToast(`${button.dataset.product} added to your basket.`);
  });
});

document.querySelector('.newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  form.querySelector('.newsletter-message').textContent = 'Thanks for signing up! We’ll be in touch.';
  form.reset();
});

document.querySelector('#current-year').textContent = String(new Date().getFullYear());

const animatedStats = document.querySelectorAll('[data-count]');
const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const number = entry.target;
    const target = Number(number.dataset.count);
    const duration = 1100;
    const start = performance.now();
    const animate = now => {
      const progress = Math.min((now - start) / duration, 1);
      number.textContent = String(Math.floor(target * progress));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
    statsObserver.unobserve(number);
  });
}, { threshold: 0.6 });
animatedStats.forEach(stat => statsObserver.observe(stat));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.service-card, .product-card, .team-card, .blog-card').forEach(card => {
  card.classList.add('reveal');
  revealObserver.observe(card);
});
