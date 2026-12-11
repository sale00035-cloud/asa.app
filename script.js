const password = document.getElementById('password');
const toggle = document.getElementById('toggle-password');
const notice = document.getElementById('notice');
const form = document.getElementById('demo-form');

toggle.addEventListener('click', () => {
  const reveal = password.type === 'password';
  password.type = reveal ? 'text' : 'password';
  toggle.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  // Intentionally do not read, transmit, or store the entered value.
  notice.textContent = 'Demo interaction only. No credentials were submitted or saved.';
});

document.getElementById('forgot-link').addEventListener('click', (event) => {
  event.preventDefault();
  notice.textContent = 'Password recovery is not implemented in this UI demo.';
});
