// grab the bits we need
const searchInput = document.getElementById('search');
const filterBtns = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product');
const emptyMsg = document.getElementById('empty-msg');
const cartBadge = document.getElementById('cart-badge');
const addBtns = document.querySelectorAll('.add-btn:not(:disabled)');

let currentCat = 'all';
let currentSearch = '';
let cartCount = 0;

function applyFilters() {
  let visible = 0;
  products.forEach(p => {
    const matchCat = currentCat === 'all' || p.dataset.cat === currentCat;
    const matchSearch = p.dataset.name.includes(currentSearch);
    if (matchCat && matchSearch) {
      p.classList.remove('hidden');
      visible++;
    } else {
      p.classList.add('hidden');
    }
  });
  emptyMsg.hidden = visible !== 0;
}

// search — filter live as you type
searchInput.addEventListener('input', e => {
  currentSearch = e.target.value.trim().toLowerCase();
  applyFilters();
});

// category buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = btn.dataset.cat;
    applyFilters();
  });
});

// cart counter
addBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    cartBadge.textContent = cartCount;
    // tiny bounce on the badge
    cartBadge.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }],
      { duration: 250 }
    );
  });
});
