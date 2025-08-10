document.getElementById('registrationForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const fullName = document.getElementById('fullname').value.trim();
  const age = document.getElementById('age').value.trim();
  const phoneInput = document.getElementById('phone').value.trim();
  const fullPhone = '+255' + phoneInput;
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const selection = document.getElementById('selection').value;
  const message = document.getElementById('message');

  
  const phonePattern = /^\+255\d{9}$/;
  if (!phonePattern.test(fullPhone)) {
    message.textContent = "Phone number must start with +255 and be followed by exactly 9 digits.";
    message.style.color = 'red';
    return;
  }


  message.textContent = "Registration successful!";
  message.style.color = 'green';

  document.getElementById('registrationForm').reset();
});
