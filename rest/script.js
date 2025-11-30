// Responsive Menu
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Smooth Scroll Navigation
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.getAttribute('href').startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// WhatsApp Contact Link
const whatsappLink = document.getElementById('whatsappLink');
whatsappLink.addEventListener('click', (e) => {
  e.preventDefault();
  const phoneNumber = '237670123456'; // replace with your WhatsApp number
  const message = encodeURIComponent("Hello Taste Haven! I’d like to place an order or make an inquiry.");
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
  window.open(whatsappURL, '_blank');
});

// Form Submissions
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Your form has been submitted successfully!');
    form.reset();
  });
});
