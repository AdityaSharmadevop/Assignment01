// API Configuration
const API_BASE_URL = 'http://localhost:8001/api';

// Page Navigation
function showPage(id, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (el) el.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Menu Tab Switching
function showTab(id, el) {
  document.querySelectorAll('.menu-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  el.classList.add('active');
}

// Form Submission
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('reservationForm');
  const successMsg = document.getElementById('success');
  const errorMsg = document.getElementById('error');
  const errorText = document.getElementById('errorText');

  if (form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();

      // Hide previous messages
      successMsg.style.display = 'none';
      errorMsg.style.display = 'none';

      // Collect form data
      const reservationData = {
        firstName: document.getElementById('fname').value,
        lastName: document.getElementById('lname').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address1').value,
        city: document.getElementById('city').value,
        pinCode: document.getElementById('pin').value,
        date: document.getElementById('resdate').value,
        timing: document.getElementById('timing').value,
        guests: document.getElementById('guests').value,
        occasion: document.getElementById('occasion').value,
        seating: document.getElementById('seating').value,
        specialRequests: document.getElementById('requests').value
      };

      try {
        // Send POST request to backend
        const response = await fetch(`${API_BASE_URL}/reservations`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(reservationData)
        });

        if (response.ok) {
          const result = await response.json();
          console.log('Reservation created:', result);
          
          // Show success message
          successMsg.style.display = 'block';
          form.style.display = 'none';
          
          // Reset form
          form.reset();
        } else {
          const error = await response.json();
          throw new Error(error.detail || 'Failed to submit reservation');
        }
      } catch (error) {
        console.error('Error submitting reservation:', error);
        errorText.textContent = `❌ ${error.message}`;
        errorMsg.style.display = 'block';
      }
    });
  }
});

// Admin - Load Reservations
async function loadReservations() {
  const container = document.getElementById('reservationsContainer');
  container.innerHTML = '<p style="text-align:center;color:var(--muted);padding:2rem">Loading reservations...</p>';

  try {
    const response = await fetch(`${API_BASE_URL}/reservations`);
    
    if (!response.ok) {
      throw new Error('Failed to load reservations');
    }

    const reservations = await response.json();

    if (reservations.length === 0) {
      container.innerHTML = '<p style="text-align:center;color:var(--muted);padding:2rem">No reservations found.</p>';
      return;
    }

    // Display reservations
    container.innerHTML = reservations.map(res => `
      <div class="reservation-card">
        <h3>${res.firstName} ${res.lastName}</h3>
        <div class="reservation-detail">
          <strong>Email:</strong>
          <span>${res.email}</span>
        </div>
        <div class="reservation-detail">
          <strong>Phone:</strong>
          <span>${res.phone}</span>
        </div>
        <div class="reservation-detail">
          <strong>Date:</strong>
          <span>${res.date}</span>
        </div>
        <div class="reservation-detail">
          <strong>Time:</strong>
          <span>${res.timing}</span>
        </div>
        <div class="reservation-detail">
          <strong>Guests:</strong>
          <span>${res.guests}</span>
        </div>
        <div class="reservation-detail">
          <strong>Occasion:</strong>
          <span>${res.occasion}</span>
        </div>
        <div class="reservation-detail">
          <strong>Seating:</strong>
          <span>${res.seating}</span>
        </div>
        ${res.address ? `
        <div class="reservation-detail">
          <strong>Address:</strong>
          <span>${res.address}, ${res.city || ''} ${res.pinCode || ''}</span>
        </div>
        ` : ''}
        ${res.specialRequests ? `
        <div class="reservation-detail">
          <strong>Special Requests:</strong>
          <span>${res.specialRequests}</span>
        </div>
        ` : ''}
        <div class="reservation-id">ID: ${res.id}</div>
      </div>
    `).join('');

  } catch (error) {
    console.error('Error loading reservations:', error);
    container.innerHTML = `<p style="text-align:center;color:#d32f2f;padding:2rem">Error loading reservations: ${error.message}</p>`;
  }
}

