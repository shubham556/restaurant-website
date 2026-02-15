// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Load and display reservations
const reservationsList = document.getElementById('reservationsList');

function loadReservations() {
    const reservations = JSON.parse(localStorage.getItem('reservations')) || [];
    displayReservations(reservations);
}

function displayReservations(reservations) {
    if (reservations.length === 0) {
        reservationsList.innerHTML = '<p class="no-reservations">No reservations yet. Go back to make a reservation!</p>';
        return;
    }
    
    reservationsList.innerHTML = reservations.map(res => `
        <div class="reservation-card" data-id="${res.id}">
            <div class="reservation-header">
                <h4>${res.name}</h4>
                <button class="delete-btn" onclick="deleteReservation(${res.id})">✕</button>
            </div>
            <div class="reservation-details">
                <p><strong>Date:</strong> ${formatDate(res.date)}</p>
                <p><strong>Time:</strong> ${res.time}</p>
                <p><strong>Guests:</strong> ${res.guests}</p>
                <p><strong>Email:</strong> ${res.email}</p>
                <p><strong>Phone:</strong> ${res.phone}</p>
                <p><strong>Special Requests:</strong> ${res.requests}</p>
            </div>
        </div>
    `).join('');
}

function deleteReservation(id) {
    let reservations = JSON.parse(localStorage.getItem('reservations')) || [];
    reservations = reservations.filter(res => res.id !== id);
    localStorage.setItem('reservations', JSON.stringify(reservations));
    displayReservations(reservations);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

// Load reservations on page load
loadReservations();
