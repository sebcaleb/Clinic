const clinicData = {
  name: 'Hope Clinic',
  services: [
    { id: 'family-care', title: 'Family Care', description: 'Comprehensive care for the whole family, including wellness visits and preventive screenings.' },
    { id: 'pediatrics', title: 'Pediatrics', description: 'Child-friendly exams, immunizations, and developmental monitoring.' },
    { id: 'women-health', title: 'Women\'s Health', description: 'Gynecological exams, prenatal care, and reproductive health counseling.' },
    { id: 'telehealth', title: 'Telehealth', description: 'Remote consultations and follow-up visits from the comfort of home.' }
  ],
  hours: {
    monday: '8:00 AM - 5:00 PM',
    tuesday: '8:00 AM - 5:00 PM',
    wednesday: '8:00 AM - 5:00 PM',
    thursday: '8:00 AM - 5:00 PM',
    friday: '8:00 AM - 4:00 PM',
    saturday: '9:00 AM - 1:00 PM',
    sunday: 'Closed'
  }
};

function initClinicSite() {
  renderServiceList();
  renderClinicHours();
  attachFormHandlers();
}

function renderServiceList() {
  const container = document.getElementById('service-list');
  if (!container) return;

  container.innerHTML = clinicData.services
    .map(service => `
      <article class="service-card" data-service-id="${service.id}">
        <h3>${service.title}</h3>
        <p>${service.description}</p>
      </article>
    `)
    .join('');
}

function renderClinicHours() {
  const hoursContainer = document.getElementById('clinic-hours');
  if (!hoursContainer) return;

  hoursContainer.innerHTML = Object.entries(clinicData.hours)
    .map(([day, time]) => `<li><strong>${capitalize(day)}:</strong> ${time}</li>`)
    .join('');
}

function attachFormHandlers() {
  const appointmentForm = document.getElementById('appointment-form');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', handleAppointmentSubmit);
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }
}

function handleAppointmentSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.querySelector('[name="name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const phone = form.querySelector('[name="phone"]').value.trim();
  const service = form.querySelector('[name="service"]').value;
  const date = form.querySelector('[name="date"]').value;

  const isValid = validateText(name) && validateEmail(email) && validatePhone(phone) && service && date;
  if (!isValid) {
    showFormMessage(form, 'Please complete all required fields with valid information.', 'error');
    return;
  }

  showFormMessage(form, 'Your appointment request has been received. We will contact you shortly.', 'success');
  form.reset();
}

function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.querySelector('[name="name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const message = form.querySelector('[name="message"]').value.trim();

  const isValid = validateText(name) && validateEmail(email) && validateText(message);
  if (!isValid) {
    showFormMessage(form, 'Please enter your name, a valid email address, and a message.', 'error');
    return;
  }

  showFormMessage(form, 'Thank you for contacting Hope Clinic. We will reply as soon as possible.', 'success');
  form.reset();
}

function validateText(value) {
  return value.length >= 2;
}

function validateEmail(email) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

function validatePhone(phone) {
  return /^\+?[0-9\s\-()]{7,20}$/.test(phone);
}

function showFormMessage(form, message, type) {
  let messageEl = form.querySelector('.form-message');
  if (!messageEl) {
    messageEl = document.createElement('div');
    messageEl.className = 'form-message';
    form.appendChild(messageEl);
  }
  messageEl.textContent = message;
  messageEl.classList.toggle('success', type === 'success');
  messageEl.classList.toggle('error', type === 'error');
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initClinicSite);
} else {
  initClinicSite();
}
