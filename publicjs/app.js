const form = document.getElementById('bookingForm');
const message = document.getElementById('message');

paypal.Buttons({
  createOrder(data, actions) {
    // hier kan je prijs aanpassen obv bestemming/datum, voorlopig vaste prijs
    return actions.order.create({
      purchase_units: [{ amount: { value: '99.99' } }]
    });
  },
  onApprove(data, actions) {
    return actions.order.capture().then(details => {
      sendBooking();
    });
  }
}).render('#paypal-button-container');

function sendBooking() {
  const booking = {
    destination: document.getElementById('destination').value,
    date: document.getElementById('travelDate').value,
    name: document.getElementById('name').value,
    email: document.getElementById('email').value
  };

  fetch('/book', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking)
  })
  .then(res => res.json())
  .then(res => {
    message.textContent = res.msg;
    form.reset();
  })
  .catch(_=>{
    message.textContent = 'Er is iets fout gegaan.';
  });
}

form.addEventListener('submit', e => e.preventDefault());
