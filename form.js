// app.js - form validation with regex explanation in comments

// Grab DOM elements
const form = document.getElementById('signupForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const phoneInput = document.getElementById('phone');
const urlInput = document.getElementById('url');
const emailInput = document.getElementById('email');

const usernameHint = document.getElementById('usernameHint');
const passwordHint = document.getElementById('passwordHint');
const phoneHint = document.getElementById('phoneHint');
const urlHint = document.getElementById('urlHint');
const emailHint = document.getElementById('emailHint');

// ---------------------- regex patterns ----------------------
// Username: letters, digits, underscore, 3-16 chars
const usernameRegex = /^[A-Za-z0-9_]{3,16}$/;
// Alternative: /^\w{3,16}$/  (where \w == [A-Za-z0-9_])

// Password: at least 8 chars, at least 1 uppercase, 1 lowercase, 1 digit, 1 special char
// Explanation: (?=.*[A-Z]) ensures at least one uppercase exists, same pattern repeats for others.
// Then .{8,} requires minimum length 8.
const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[{\]};:'",<.>/?\\|`~]).{8,}$/;

// Phone: optional leading +, then 10-15 digits (E.164-like)
const phoneRegex = /^\+?\d{10,15}$/;
// US-style (alternative):
// const phoneUSRegex = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;

// URL: optional http/https, optional www., domain labels and TLD (2+ letters), optional rest
const urlRegex = /^(https?:\/\/)?(www\.)?[A-Za-z0-9-]+(\.[A-Za-z]{2,})+\/?.*$/i;

// Email: practical pattern for common emails
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// ---------------------- helper functions ----------------------
function showValid(inputEl, hintEl, message){
  inputEl.classList.remove('invalid');
  inputEl.classList.add('valid');
  const status = inputEl.nextElementSibling;
  status.classList.remove('invalid');
  status.classList.add('valid');
  hintEl.textContent = message || 'Looks good';
}

function showInvalid(inputEl, hintEl, message){
  inputEl.classList.remove('valid');
  inputEl.classList.add('invalid');
  const status = inputEl.nextElementSibling;
  status.classList.remove('valid');
  status.classList.add('invalid');
  hintEl.textContent = message || 'Invalid';
}

// validate functions for each field with explanatory messages
function validateUsername(){
  const v = usernameInput.value.trim();
  if(v === ''){
    showInvalid(usernameInput, usernameHint, 'Username required (3-16 chars).');
    return false;
  }
  if(usernameRegex.test(v)){
    showValid(usernameInput, usernameHint, 'Valid username.');
    return true;
  } else {
    showInvalid(usernameInput, usernameHint, '3-16 chars; letters, numbers and _ only.');
    return false;
  }
}

function validatePassword(){
  const v = passwordInput.value;
  if(v === ''){
    showInvalid(passwordInput, passwordHint, 'Password required (min 8).');
    return false;
  }
  // test the regex; JS supports lookaheads used here
  if(passwordRegex.test(v)){
    showValid(passwordInput, passwordHint, 'Strong password.');
    return true;
  } else {
    // give progressive hints
    const checks = [
      {ok: /[A-Z]/.test(v), msg: 'add uppercase' },
      {ok: /[a-z]/.test(v), msg: 'add lowercase' },
      {ok: /\d/.test(v), msg: 'add a digit' },
      {ok: /[!@#$%^&*()_\-+=\[{\]};:'",<.>/?\\|`~]/.test(v), msg: 'add special char' },
      {ok: v.length >= 8, msg: 'use at least 8 characters' }
    ];
    const missing = checks.filter(c => !c.ok).map(c => c.msg);
    showInvalid(passwordInput, passwordHint, 'Missing: ' + missing.join(', '));
    return false;
  }
}

function validatePhone(){
  const v = phoneInput.value.trim();
  if(v === ''){
    // phone optional in this form — mark neutral (show invalid only if user typed something wrong)
    phoneInput.classList.remove('valid','invalid');
    phoneInput.nextElementSibling.classList.remove('valid','invalid');
    phoneHint.textContent = 'Optional';
    return true;
  }
  if(phoneRegex.test(v)){
    showValid(phoneInput, phoneHint, 'Valid phone.');
    return true;
  } else {
    showInvalid(phoneInput, phoneHint, 'Use digits; optional leading +; 10–15 digits total.');
    return false;
  }
}

function validateURL(){
  const v = urlInput.value.trim();
  if(v === ''){
    urlInput.classList.remove('valid','invalid');
    urlInput.nextElementSibling.classList.remove('valid','invalid');
    urlHint.textContent = 'Optional';
    return true;
  }
  if(urlRegex.test(v)){
    showValid(urlInput, urlHint, 'Looks like a valid URL.');
    return true;
  } else {
    showInvalid(urlInput, urlHint, 'Enter a proper URL (example: https://example.com).');
    return false;
  }
}

function validateEmail(){
  const v = emailInput.value.trim();
  if(v === ''){
    showInvalid(emailInput, emailHint, 'Email required.');
    return false;
  }
  if(emailRegex.test(v)){
    showValid(emailInput, emailHint, 'Valid email.');
    return true;
  } else {
    showInvalid(emailInput, emailHint, 'Email seems invalid (check @ and domain).');
    return false;
  }
}

// ---------------------- event listeners ----------------------
// real-time validation on input
usernameInput.addEventListener('input', validateUsername);
passwordInput.addEventListener('input', validatePassword);
phoneInput.addEventListener('input', validatePhone);
urlInput.addEventListener('input', validateURL);
emailInput.addEventListener('input', validateEmail);

// final validation on submit
form.addEventListener('submit', (e) => {
  e.preventDefault(); // prevent real submit for this learning demo
  const ok = [
    validateUsername(),
    validatePassword(),
    validatePhone(),
    validateURL(),
    validateEmail()
  ].every(Boolean);

  if(ok){
    alert('All fields valid — form ready to submit! (demo)');
  } else {
    alert('Please fix the highlighted fields.');
  }
});
