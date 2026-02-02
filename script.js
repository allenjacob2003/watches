const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

const smoothLinks = document.querySelectorAll('a[href^="#"]');

smoothLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

if (filterButtons.length) {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;

      menuCards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = filter === 'all' || category === filter;
        card.style.display = shouldShow ? 'block' : 'none';
      });
    });
  });
}

const testimonials = document.querySelectorAll('.testimonial');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
let testimonialIndex = 0;

const showTestimonial = (index) => {
  testimonials.forEach((testimonial, idx) => {
    testimonial.classList.toggle('active', idx === index);
  });
};

if (testimonials.length) {
  showTestimonial(testimonialIndex);
  const nextTestimonial = () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial(testimonialIndex);
  };

  const prevTestimonial = () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(testimonialIndex);
  };

  if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
  if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);

  setInterval(nextTestimonial, 7000);
}

const chatbotToggle = document.querySelector('.chatbot-toggle');
const chatbot = document.querySelector('.chatbot');
const chatbotClose = document.querySelector('.chatbot-close');

if (chatbotToggle && chatbot) {
  const toggleChatbot = () => {
    chatbot.classList.toggle('open');
    chatbot.setAttribute('aria-hidden', !chatbot.classList.contains('open'));
  };

  chatbotToggle.addEventListener('click', toggleChatbot);
  if (chatbotClose) chatbotClose.addEventListener('click', toggleChatbot);
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.fullName.value.trim();
    const email = contactForm.email.value.trim();
    const phone = contactForm.phone.value.trim();
    const model = contactForm.model.value.trim();
    const message = contactForm.message.value.trim();
    const messageBox = contactForm.querySelector('.form-message');

    if (!name || !email || !phone || !model || !message) {
      messageBox.textContent = 'Please complete all fields.';
      messageBox.style.color = '#d35b5b';
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      messageBox.textContent = 'Please enter a valid email address.';
      messageBox.style.color = '#d35b5b';
      return;
    }

    messageBox.textContent = 'Order received! We will contact you shortly.';
    messageBox.style.color = '#2f7a55';
    contactForm.reset();
  });
}

const newsletterForms = document.querySelectorAll('.newsletter-form');
newsletterForms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = form.querySelector('input[name="newsletterEmail"]');
    const messageBox = form.querySelector('.form-message');
    const email = emailInput.value.trim();

    if (!/\S+@\S+\.\S+/.test(email)) {
      messageBox.textContent = 'Enter a valid email to subscribe.';
      messageBox.style.color = '#f4c7b9';
      return;
    }

    messageBox.textContent = 'Welcome to Bloom! Check your inbox for perks.';
    messageBox.style.color = '#c4d7c1';
    form.reset();
  });
});
