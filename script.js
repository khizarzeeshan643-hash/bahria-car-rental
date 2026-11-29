const WHATSAPP_NUMBER = "923170516940";

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Quick Quote Date & Price Calculator
const quickCategory = document.getElementById('quickCategory');
const quickPickup = document.getElementById('quickPickup');
const quickReturn = document.getElementById('quickReturn');
const quickDriver = document.getElementById('quickDriver');
const calcDays = document.getElementById('calcDays');
const calcTotal = document.getElementById('calcTotal');

// Set default pickup (today) and return (tomorrow)
const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
quickPickup.valueAsDate = today;
quickReturn.valueAsDate = tomorrow;

function updateQuickEstimate() {
  const start = new Date(quickPickup.value);
  const end = new Date(quickReturn.value);
  let days = Math.round((end - start) / (1000 * 60 * 60 * 24));
  if (isNaN(days) || days < 1) days = 1;

  const selectedOption = quickCategory.options[quickCategory.selectedIndex];
  const dailyRate = parseInt(selectedOption.getAttribute('data-rate'), 10) || 9500;
  const total = days * dailyRate;

  calcDays.textContent = `${days} Day${days > 1 ? 's' : ''}`;
  calcTotal.textContent = `PKR ${total.toLocaleString()}`;
  return { days, total };
}

quickCategory.addEventListener('change', updateQuickEstimate);
quickPickup.addEventListener('change', updateQuickEstimate);
quickReturn.addEventListener('change', updateQuickEstimate);
updateQuickEstimate();

// Quick Quote Form -> WhatsApp
document.getElementById('quickQuoteForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const { days, total } = updateQuickEstimate();
  const car = quickCategory.value;
  const driver = quickDriver.value;

  const msg =
    `Assalam-o-Alaikum Bahria Car Rental,%0A` +
    `*Instant Car Quote Request*%0A` +
    `*Vehicle:* ${encodeURIComponent(car)}%0A` +
    `*Pickup:* ${encodeURIComponent(quickPickup.value)}%0A` +
    `*Return:* ${encodeURIComponent(quickReturn.value)} (${days} Day${days > 1 ? 's' : ''})%0A` +
    `*Preference:* ${encodeURIComponent(driver)}%0A` +
    `*Estimated Total:* PKR ${total.toLocaleString()}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
});

// Fleet Category Filter Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const carCards = document.querySelectorAll('.car-card');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    carCards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Copy Phone Number
const copyBtn = document.getElementById('copyPhoneBtn');
copyBtn.addEventListener('click', () => {
  const phone = copyBtn.getAttribute('data-phone');
  navigator.clipboard.writeText(phone).then(() => {
    copyBtn.textContent = 'Copied!';
    setTimeout(() => (copyBtn.textContent = 'Copy'), 2000);
  });
});

// Full Booking Form -> WhatsApp
document.getElementById('fullBookingForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('clientName').value.trim();
  const pickup = document.getElementById('pickupArea').value.trim();
  const car = document.getElementById('carSelect').value;
  const tripType = document.getElementById('tripType').value;
  const days = document.getElementById('tripDays').value;
  const notes = document.getElementById('tripNotes').value.trim();

  const msg =
    `Assalam-o-Alaikum Bahria Car Rental,%0A` +
    `*New Vehicle Booking Request*%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Pickup Area:* ${encodeURIComponent(pickup)}%0A` +
    `*Vehicle:* ${encodeURIComponent(car)}%0A` +
    `*Service:* ${encodeURIComponent(tripType)}%0A` +
    `*Duration:* ${encodeURIComponent(days)} Day(s)%0A` +
    `*Notes:* ${encodeURIComponent(notes || 'Please confirm availability.')}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
});

// Dynamic Year
document.getElementById('year').textContent = new Date().getFullYear();