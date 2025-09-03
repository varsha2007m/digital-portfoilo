document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Simple form validation (you can expand this)
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert('Please fill out all fields.');
    return;
  }

  // Simulate form submission
  alert('Thank you for your message, ' + name + '!');
  
  // Reset the form
  this.reset();
});