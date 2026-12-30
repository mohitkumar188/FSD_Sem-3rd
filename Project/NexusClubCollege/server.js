const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Default sample data (first run par data.json khud create ho jayegi)
const defaultData = {
    events: [
        {
            _id: 'ev_1',
            name: 'Annual Tech Hackathon 2027',
            category: 'Technical',
            date: '2027-01-18',
            time: '10:00 AM',
            venue: 'Main Auditorium, Block A',
            description: '24-hour coding hackathon focused on real-world campus and AI solutions. Open to all branches.',
            capacity: 120,
            featured: true
        },
        {
            _id: 'ev_2',
            name: 'Web Dev Bootcamp: Node & Express',
            category: 'Workshop',
            date: '2027-01-24',
            time: '02:00 PM',
            venue: 'Seminar Hall 2',
            description: 'Hands-on session covering REST APIs, Express routing, and frontend-backend integration.',
            capacity: 60,
            featured: false
        },
        {
            _id: 'ev_3',
            name: 'Rhythm & Beats Cultural Night',
            category: 'Cultural',
            date: '2027-02-02',
            time: '05:30 PM',
            venue: 'Open Air Theatre',
            description: 'Live music, dance performances, and open mic showcase hosted by the Cultural Society.',
            capacity: 200,
            featured: false
        },
        {
            _id: 'ev_4',
            name: 'Inter-Department Cricket League',
            category: 'Sports',
            date: '2027-02-10',
            time: '09:00 AM',
            venue: 'College Sports Ground',
            description: 'Knockout leather-ball cricket tournament between all B.Tech departments.',
            capacity: 80,
            featured: false
        }
    ],
    registrations: []
};

// Helper functions: data.json read aur write karne ke liye
function readData() {
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2));
        return JSON.parse(JSON.stringify(defaultData));
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
}

function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// ================= API ROUTES =================

// Admin Login Check
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'admin123') {
        return res.json({ success: true, message: 'Login successful' });
    }
    res.status(401).json({ success: false, message: 'Invalid username or password' });
});

// GET all events (with live registration count)
app.get('/api/events', (req, res) => {
    const data = readData();
    const eventsWithCount = data.events.map((ev) => {
        const regCount = data.registrations.filter((r) => r.eventId === ev._id).length;
        return { ...ev, registeredCount: regCount };
    });
    res.json(eventsWithCount);
});

// POST add a new event (Admin)
app.post('/api/events', (req, res) => {
    const data = readData();
    if (req.body.featured) {
        data.events.forEach((ev) => (ev.featured = false));
    }

    const newEvent = {
        _id: 'ev_' + Date.now(),
        name: req.body.name,
        category: req.body.category,
        date: req.body.date,
        time: req.body.time,
        venue: req.body.venue,
        description: req.body.description,
        capacity: Number(req.body.capacity) || 100,
        featured: Boolean(req.body.featured)
    };

    data.events.unshift(newEvent);
    writeData(data);
    res.status(201).json(newEvent);
});

// PUT edit an event (Admin)
app.put('/api/events/:id', (req, res) => {
    const data = readData();
    const index = data.events.findIndex((ev) => ev._id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Event not found' });

    if (req.body.featured) {
        data.events.forEach((ev) => (ev.featured = false));
    }

    const updated = {
        ...data.events[index],
        name: req.body.name,
        category: req.body.category,
        date: req.body.date,
        time: req.body.time,
        venue: req.body.venue,
        description: req.body.description,
        capacity: Number(req.body.capacity) || 100,
        featured: Boolean(req.body.featured)
    };

    data.events[index] = updated;

    // Event name update hone par registrations mein bhi update kar do
    data.registrations.forEach((r) => {
        if (r.eventId === updated._id) r.eventName = updated.name;
    });

    writeData(data);
    res.json(updated);
});

// DELETE an event (Admin)
app.delete('/api/events/:id', (req, res) => {
    const data = readData();
    const exists = data.events.some((ev) => ev._id === req.params.id);
    if (!exists) return res.status(404).json({ message: 'Event not found' });

    data.events = data.events.filter((ev) => ev._id !== req.params.id);
    data.registrations = data.registrations.filter((r) => r.eventId !== req.params.id);
    writeData(data);

    res.json({ message: 'Event deleted successfully' });
});

// GET all registrations (Admin)
app.get('/api/registrations', (req, res) => {
    const data = readData();
    res.json(data.registrations);
});

// POST student registration
app.post('/api/registrations', (req, res) => {
    const data = readData();
    const { eventId, studentName, email, collegeYear, phone } = req.body;
    const cleanEmail = email.trim().toLowerCase();

    const event = data.events.find((ev) => ev._id === eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const currentCount = data.registrations.filter((r) => r.eventId === eventId).length;
    if (currentCount >= event.capacity) {
        return res.status(400).json({ message: 'Sorry, this event is already full!' });
    }

    const alreadyRegistered = data.registrations.find(
        (r) => r.eventId === eventId && r.email === cleanEmail
    );
    if (alreadyRegistered) {
        return res.status(400).json({ message: 'You are already registered for this event with this email.' });
    }

    const registration = {
        _id: 'reg_' + Date.now(),
        eventId,
        eventName: event.name,
        studentName: studentName.trim(),
        email: cleanEmail,
        collegeYear: collegeYear.trim(),
        phone: phone.trim(),
        ticketId: 'NEXUS-' + Math.floor(1000 + Math.random() * 9000)
    };

    data.registrations.unshift(registration);
    writeData(data);

    res.status(201).json({ message: 'Registration successful!', registration, event });
});

// DELETE a registration (Admin)
app.delete('/api/registrations/:id', (req, res) => {
    const data = readData();
    data.registrations = data.registrations.filter((r) => r._id !== req.params.id);
    writeData(data);
    res.json({ message: 'Registration removed' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});