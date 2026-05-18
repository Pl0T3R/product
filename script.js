const productImages = [
  "images/image-product-1.jpg",
  "images/image-product-2.jpg",
  "images/image-product-3.jpg",
  "images/image-product-4.jpg"
];
let currentImgIndex = 0;

const heroImg = document.getElementById('hero-img');
const thumbs = document.querySelectorAll('.thumb');
const lightbox = document.getElementById('lightbox');
const lightboxHero = document.getElementById('lightbox-hero');
const lightboxThumbs = document.querySelectorAll('.lightbox-thumb');

function updateGallery(index) {
  currentImgIndex = index;
  heroImg.src = productImages[currentImgIndex];
  thumbs.forEach((t, i) => t.classList.toggle('active', i === index));
}

function updateLightbox(index) {
  currentImgIndex = index;
  lightboxHero.src = productImages[currentImgIndex];
  lightboxThumbs.forEach((t, i) => t.classList.toggle('active', i === index));
}

thumbs.forEach((thumb, i) => {
  thumb.addEventListener('click', () => updateGallery(i));
});

heroImg.addEventListener('click', () => {
  if (window.innerWidth > 850) {
    updateLightbox(currentImgIndex);
    lightbox.classList.remove('hidden');
  }
});

document.getElementById('lightbox-close').addEventListener('click', () => lightbox.classList.add('hidden'));
lightboxThumbs.forEach((thumb, i) => {
  thumb.addEventListener('click', () => updateLightbox(i));
});

const shiftIndex = (dir, updateFn) => {
  let idx = currentImgIndex + dir;
  if (idx < 0) idx = productImages.length - 1;
  if (idx >= productImages.length) idx = 0;
  updateFn(idx);
};

document.getElementById('mobile-prev').addEventListener('click', () => shiftIndex(-1, updateGallery));
document.getElementById('mobile-next').addEventListener('click', () => shiftIndex(1, updateGallery));
document.getElementById('lightbox-prev').addEventListener('click', () => shiftIndex(-1, updateLightbox));
document.getElementById('lightbox-next').addEventListener('click', () => shiftIndex(1, updateLightbox));

let cartQty = 0;
const qtyVal = document.getElementById('qty-val');
const cartBadge = document.getElementById('cart-badge');
const cartWrapper = document.getElementById('cart-wrapper');

document.getElementById('qty-plus').addEventListener('click', () => qtyVal.textContent = ++cartQty);
document.getElementById('qty-minus').addEventListener('click', () => {
  if (cartQty > 0) qtyVal.textContent = --cartQty;
});

document.getElementById('add-to-cart').addEventListener('click', () => {
  if (cartQty === 0) return;
  cartBadge.textContent = cartQty;
  cartBadge.classList.remove('hidden');
  renderCartItems(cartQty);
});

function renderCartItems(qty) {
  cartWrapper.innerHTML = `
    <div class="cart-item">
      <img src="images/image-product-1-thumbnail.jpg" alt="">
      <div class="cart-item-info">
        <p>Fall Limited Edition Sneakers</p>
        <p>$125.00 x ${qty} <span class="total">$${(125 * qty).toFixed(2)}</span></p>
      </div>
      <button class="delete-btn" id="delete-item">
        <img src="images/icon-delete.svg" alt="Delete product">
      </button>
    </div>
    <button class="checkout-btn">Checkout</button>
  `;
  
  document.getElementById('delete-item').addEventListener('click', () => {
    cartQty = 0;
    qtyVal.textContent = 0;
    cartBadge.classList.add('hidden');
    cartWrapper.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
  });
}

const cartToggle = document.getElementById('cart-toggle');
const cartDropdown = document.getElementById('cart-dropdown');
cartToggle.addEventListener('click', () => cartDropdown.classList.toggle('hidden'));

const mobileNav = document.getElementById('mobile-nav');
const overlay = document.getElementById('menu-overlay');
document.getElementById('menu-open-btn').addEventListener('click', () => {
  mobileNav.classList.add('open');
  overlay.classList.add('open');
});
document.getElementById('menu-close-btn').addEventListener('click', () => {
  mobileNav.classList.remove('open');
  overlay.classList.remove('open');
});
overlay.addEventListener('click', () => {
  mobileNav.classList.remove('open');
  overlay.classList.remove('open');
});