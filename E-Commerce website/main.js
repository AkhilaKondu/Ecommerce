let header = document.querySelector('header');

window.addEventListener('scroll', () => {
    header.classList.toggle('shadow', window.scrollY > 0);
});
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}
window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}
document.addEventListener('DOMContentLoaded', function () {
    console.log("main.js loaded and DOM ready");

    let cartCount = 0;
    const cartCountSpan = document.querySelector('.cart span');
    const cartButtons = document.querySelectorAll('.shop-container .box a, .new .box a');
    const cartItemsList = document.getElementById('cart-items');
    const cartPanel = document.getElementById('cart-panel');
    const cartIcon = document.querySelector('.cart');

    cartButtons.forEach(button => {
        button.addEventListener('click', function (event) {
            event.preventDefault();
            cartCount++;
            cartCountSpan.textContent = cartCount;

            const box = event.target.closest('.box');
            const name = box.querySelector('h2')?.textContent || 'Unknown';
            const price = box.querySelector('span')?.textContent || '0.00';

           // Create cart item block
const imgSrc = box.querySelector('img')?.src || '';
const li = document.createElement('li');
li.style.display = 'flex';
li.style.alignItems = 'center';
li.style.justifyContent = 'space-between';
li.style.marginBottom = '10px';

li.innerHTML = `
  <img src="${imgSrc}" alt="${name}" style="width: 50px; height: 50px; object-fit: cover; margin-right: 10px;">
  <div style="flex: 1;">
    <p style="margin: 0; font-weight: bold;">${name}</p>
    <p style="margin: 0;">${price}</p>
  </div>
  <button class="remove-btn" style="background: red; color: white; border: none; padding: 5px;">X</button>
`;

cartItemsList.appendChild(li);

// Remove item from cart when X is clicked
li.querySelector('.remove-btn').addEventListener('click', () => {
  li.remove();
  cartCount--;
  cartCountSpan.textContent = cartCount;
});
        });
    });

    // Toggle cart panel visibility on cart icon click
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        cartPanel.style.display = (cartPanel.style.display === 'none') ? 'block' : 'none';
    });
});