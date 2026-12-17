// 1. Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle) {
  toggle.addEventListener('click', () => links.classList.toggle('show'));
}

// 2. Theme switching
const themeBtn = document.getElementById('theme-btn');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
}

// 3. Form validation
const form = document.getElementById('order-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    if (name.value.trim() === '') { name.nextElementSibling.textContent = 'Name is required'; valid = false; }
    else { name.nextElementSibling.textContent = ''; }

    if (email.value.trim() === '') { email.nextElementSibling.textContent = 'Email is required'; valid = false; }
    else { email.nextElementSibling.textContent = ''; }

    if (message.value.trim() === '') { message.nextElementSibling.textContent = 'Please enter your order'; valid = false; }
    else { message.nextElementSibling.textContent = ''; }

    if (valid) {
      alert('Thank you! Your order has been sent to Muna\'s Bakery.');
      form.reset();
    }
  });
}