const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Temporary in-memory storage for validated submissions.
const submissions = [];

function validateSubmission(data) {
  const errors = {};
  const name = (data.name || '').trim();
  const email = (data.email || '').trim();
  const phone = (data.phone || '').trim();
  const subject = (data.subject || '').trim();
  const message = (data.message || '').trim();

  if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (phone.length > 0 && !/^\d{10}$/.test(phone)) {
    errors.phone = 'Phone must be exactly 10 digits, or left blank.';
  }

  if (subject.length === 0) {
    errors.subject = 'Please choose a subject.';
  }

  if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

app.get('/', (req, res) => {
  res.render('index', { errors: {}, old: {} });
});

app.post('/submit', (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  const { valid, errors } = validateSubmission(req.body);

  if (!valid) {
    return res.render('index', { errors, old: req.body });
  }

  const submission = {
    id: submissions.length + 1,
    name: name.trim(),
    email: email.trim(),
    phone: (phone || '').trim(),
    subject: subject.trim(),
    message: message.trim(),
    submittedAt: new Date().toLocaleString()
  };
  submissions.push(submission);

  res.render('submission', submission);
});

app.get('/submissions', (req, res) => {
  res.render('submissions', { submissions });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
