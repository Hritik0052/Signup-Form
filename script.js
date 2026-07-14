const form = document.getElementById('signup-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailMessage = document.getElementById('email-message');
const passwordMessage = document.getElementById('password-message');
const formMessage = document.getElementById('form-message');

let isEmailValid = false;
let isPasswordValid = false;

function setMessage(element, text, type) {
  element.textContent = text;
  element.className = 'message' + (type ? ' ' + type : '');
}

function validateEmail() {
  const value = emailInput.value;
  isEmailValid = value.length > 3 && value.includes('@') && value.includes('.');

  if (!isEmailValid) {
    setMessage(emailMessage, 'Email must be longer than 3 characters and contain "@" and "."', 'error');
  } else {
    setMessage(emailMessage, '', '');
  }

  updateFormMessage();
}

function validatePassword() {
  const value = passwordInput.value;
  isPasswordValid = value.length > 8;

  if (!isPasswordValid) {
    setMessage(passwordMessage, 'Password must be longer than 8 characters', 'error');
  } else {
    setMessage(passwordMessage, '', '');
  }

  updateFormMessage();
}

function updateFormMessage() {
  if (isEmailValid && isPasswordValid) {
    setMessage(emailMessage, '', '');
    setMessage(passwordMessage, '', '');
    setMessage(formMessage, 'All good to go', 'success');
  } else {
    setMessage(formMessage, '', '');
  }
}

emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', validatePassword);

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!isEmailValid || !isPasswordValid) {
    return;
  }

  const confirmed = window.confirm('Are you sure you want to sign up?');

  if (confirmed) {
    alert('Successful signup!');
  } else {
    form.reset();
    window.location.href = window.location.pathname;
  }
});
