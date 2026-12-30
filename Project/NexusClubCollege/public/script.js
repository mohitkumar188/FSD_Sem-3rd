let allEvents = [];
let allRegistrations = [];
let isAdmin = false;

// Page load hote hi events aur registrations fetch karo
document.addEventListener('DOMContentLoaded', () => {
    loadEvents();
    loadRegistrationCount();

    // Search & Filter listeners
    document.getElementById('search-input').addEventListener('input', renderEvents);
    document.getElementById('category-filter').addEventListener('change', renderEvents);
    document.getElementById('reg-search-input').addEventListener('input', renderRegistrations);
    document.getElementById('reg-event-filter').addEventListener('change', renderRegistrations);

    // Admin toggle button
    document.getElementById('toggle-admin-btn').addEventListener('click', () => {
        if (isAdmin) {
            showAdminView();
        } else {
            document.getElementById('login-error').textContent = '';
            document.getElementById('login-form').reset();
            openModal('login-modal');
        }
    });

    // Admin Logout
    document.getElementById('logout-btn').addEventListener('click', () => {
        isAdmin = false;
        showStudentView();
    });

    // Cancel Edit button
    document.getElementById('cancel-edit-btn').addEventListener('click', resetEventForm);
});

// ================= FETCH DATA FROM NODE API =================

async function loadEvents() {
    const res = await fetch('/api/events');
    allEvents = await res.json();

    document.getElementById('stat-events').textContent = allEvents.length;
    document.getElementById('admin-stat-events').textContent = allEvents.length;

    renderFeaturedEvent();
    renderEvents();
    if (isAdmin) {
        renderAdminEvents();
        populateRegEventFilter();
    }
}

async function loadRegistrationCount() {
    const res = await fetch('/api/registrations');
    allRegistrations = await res.json();

    document.getElementById('stat-registrations').textContent = allRegistrations.length;
    document.getElementById('admin-stat-regs').textContent = allRegistrations.length;

    if (isAdmin) {
        renderRegistrations();
    }
}

// ================= STUDENT SIDE RENDERING =================

function renderFeaturedEvent() {
    const container = document.getElementById('featured-container');
    const featured = allEvents.find((e) => e.featured) || allEvents[0];

    if (!featured) {
        container.innerHTML = '<p class="muted">No featured event right now.</p>';
        return;
    }

    const seatsLeft = featured.capacity - (featured.registeredCount || 0);
    const isFull = seatsLeft <= 0;

    container.innerHTML = `
    <div class="featured-card">
      <div>
        <span class="badge">${featured.category} • Featured</span>
        <h3>${featured.name}</h3>
        <p>${featured.description}</p>
        <div class="featured-meta">
          Date: ${featured.date} | Time: ${featured.time} | Venue: ${featured.venue} | Seats Left: ${Math.max(seatsLeft, 0)}
        </div>
      </div>
      <button class="btn btn-light" ${isFull ? 'disabled' : ''} onclick="openRegisterModal('${featured._id}')">
        ${isFull ? 'Housefull' : 'Register Now'}
      </button>
    </div>
  `;
}

function renderEvents() {
    const grid = document.getElementById('events-grid');
    const search = document.getElementById('search-input').value.trim().toLowerCase();
    const category = document.getElementById('category-filter').value;

    const filtered = allEvents.filter((ev) => {
        const matchName = ev.name.toLowerCase().includes(search);
        const matchCat = category === 'All' || ev.category === category;
        return matchName && matchCat;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<p class="muted">No events matched your search.</p>';
        return;
    }

    grid.innerHTML = filtered.map((ev) => {
        const seatsLeft = ev.capacity - (ev.registeredCount || 0);
        const isFull = seatsLeft <= 0;

        return `
      <div class="event-card">
        <div>
          <div class="event-top">
            <span class="badge">${ev.category}</span>
            <span class="seats-pill ${isFull ? 'full' : ''}">
              ${isFull ? 'Housefull' : `${seatsLeft} seats left`}
            </span>
          </div>
          <h3>${ev.name}</h3>
          <div class="event-meta">
            <div><strong>Date & Time:</strong> ${ev.date} at ${ev.time}</div>
            <div><strong>Venue:</strong> ${ev.venue}</div>
          </div>
          <p class="muted">${ev.description}</p>
        </div>
        <button class="btn btn-primary full-width" ${isFull ? 'disabled' : ''} onclick="openRegisterModal('${ev._id}')">
          ${isFull ? 'Registration Closed' : 'Register'}
        </button>
      </div>
    `;
    }).join('');
}

// ================= STUDENT REGISTRATION =================

function openRegisterModal(eventId) {
    const ev = allEvents.find((e) => e._id === eventId);
    if (!ev) return;

    document.getElementById('reg-event-id').value = ev._id;
    document.getElementById('reg-event-title').textContent = `Register: ${ev.name}`;
    document.getElementById('reg-error').textContent = '';
    document.getElementById('register-form').reset();
    openModal('register-modal');
}

document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errorBox = document.getElementById('reg-error');
    errorBox.textContent = '';

    const payload = {
        eventId: document.getElementById('reg-event-id').value,
        studentName: document.getElementById('reg-name').value,
        email: document.getElementById('reg-email').value,
        collegeYear: document.getElementById('reg-college').value,
        phone: document.getElementById('reg-phone').value
    };

    const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) {
        errorBox.textContent = data.message;
        return;
    }

    closeModal('register-modal');
    showConfirmationTicket(data.registration, data.event);
    loadEvents();
    loadRegistrationCount();
});

function showConfirmationTicket(reg, ev) {
    document.getElementById('ticket-content').innerHTML = `
    <div class="ticket-card">
      <div class="ticket-id">Pass ID: ${reg.ticketId}</div>
      <p><strong>Event:</strong> ${ev.name}</p>
      <p><strong>Student:</strong> ${reg.studentName}</p>
      <p><strong>College/Year:</strong> ${reg.collegeYear}</p>
      <p><strong>Date & Time:</strong> ${ev.date} at ${ev.time}</p>
      <p><strong>Venue:</strong> ${ev.venue}</p>
    </div>
  `;
    openModal('ticket-modal');
}

// ================= ADMIN LOGIN & VIEW SWITCH =================

document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('admin-user').value;
    const password = document.getElementById('admin-pass').value;

    const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (!res.ok) {
        document.getElementById('login-error').textContent = data.message;
        return;
    }

    isAdmin = true;
    closeModal('login-modal');
    showAdminView();
});

function showStudentView() {
    document.getElementById('student-view').classList.remove('hidden');
    document.getElementById('admin-view').classList.add('hidden');
    document.getElementById('toggle-admin-btn').textContent = 'Admin Panel';
}

function showAdminView() {
    document.getElementById('student-view').classList.add('hidden');
    document.getElementById('admin-view').classList.remove('hidden');
    document.getElementById('toggle-admin-btn').textContent = 'Admin Active';
    loadEvents();
    loadRegistrationCount();
}

// ================= ADMIN EVENT CRUD =================

document.getElementById('event-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-event-id').value;

    const eventData = {
        name: document.getElementById('ev-name').value,
        category: document.getElementById('ev-category').value,
        date: document.getElementById('ev-date').value,
        time: document.getElementById('ev-time').value,
        venue: document.getElementById('ev-venue').value,
        capacity: Number(document.getElementById('ev-capacity').value),
        description: document.getElementById('ev-desc').value,
        featured: document.getElementById('ev-featured').checked
    };

    const url = editId ? `/api/events/${editId}` : '/api/events';
    const method = editId ? 'PUT' : 'POST';

    await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventData)
    });

    resetEventForm();
    loadEvents();
    loadRegistrationCount();
});

function renderAdminEvents() {
    const tbody = document.getElementById('admin-events-tbody');
    tbody.innerHTML = allEvents.map((ev) => `
    <tr>
      <td><strong>${ev.name}</strong> ${ev.featured ? '<span class="badge">Featured</span>' : ''}</td>
      <td>${ev.category}</td>
      <td>${ev.date} (${ev.time})</td>
      <td>${ev.venue}</td>
      <td>${ev.registeredCount || 0} / ${ev.capacity}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="editEvent('${ev._id}')">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteEvent('${ev._id}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

function editEvent(id) {
    const ev = allEvents.find((e) => e._id === id);
    if (!ev) return;

    document.getElementById('edit-event-id').value = ev._id;
    document.getElementById('ev-name').value = ev.name;
    document.getElementById('ev-category').value = ev.category;
    document.getElementById('ev-date').value = ev.date;
    document.getElementById('ev-time').value = ev.time;
    document.getElementById('ev-venue').value = ev.venue;
    document.getElementById('ev-capacity').value = ev.capacity;
    document.getElementById('ev-desc').value = ev.description;
    document.getElementById('ev-featured').checked = ev.featured;

    document.getElementById('form-title').textContent = 'Edit Event';
    document.getElementById('save-event-btn').textContent = 'Update Event';
    document.getElementById('cancel-edit-btn').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetEventForm() {
    document.getElementById('event-form').reset();
    document.getElementById('edit-event-id').value = '';
    document.getElementById('form-title').textContent = 'Add New Event';
    document.getElementById('save-event-btn').textContent = 'Add Event';
    document.getElementById('cancel-edit-btn').classList.add('hidden');
}

async function deleteEvent(id) {
    if (!confirm('Delete this event and its registrations?')) return;
    await fetch(`/api/events/${id}`, { method: 'DELETE' });
    loadEvents();
    loadRegistrationCount();
}

// ================= ADMIN REGISTRATIONS VIEW =================

function populateRegEventFilter() {
    const select = document.getElementById('reg-event-filter');
    const current = select.value;
    select.innerHTML = '<option value="All">All Events</option>' +
        allEvents.map((e) => `<option value="${e._id}">${e.name}</option>`).join('');
    select.value = current || 'All';
}

function renderRegistrations() {
    const tbody = document.getElementById('admin-regs-tbody');
    const search = document.getElementById('reg-search-input').value.trim().toLowerCase();
    const eventFilter = document.getElementById('reg-event-filter').value;

    const filtered = allRegistrations.filter((r) => {
        const matchText =
            r.studentName.toLowerCase().includes(search) ||
            r.email.toLowerCase().includes(search) ||
            r.ticketId.toLowerCase().includes(search);
        const matchEvent = eventFilter === 'All' || r.eventId === eventFilter;
        return matchText && matchEvent;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="muted">No registrations found.</td></tr>';
        return;
    }

    tbody.innerHTML = filtered.map((r) => `
    <tr>
      <td><strong>${r.ticketId}</strong></td>
      <td>${r.studentName}</td>
      <td>${r.email}</td>
      <td>${r.collegeYear}</td>
      <td>${r.phone}</td>
      <td>${r.eventName}</td>
      <td><button class="btn btn-danger btn-sm" onclick="deleteRegistration('${r._id}')">Remove</button></td>
    </tr>
  `).join('');
}

async function deleteRegistration(id) {
    if (!confirm('Remove this registration?')) return;
    await fetch(`/api/registrations/${id}`, { method: 'DELETE' });
    loadEvents();
    loadRegistrationCount();
}

// Modal Helpers
function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }