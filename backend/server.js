const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

let queue = [];
let currentServing = null;

// Customer check-in
app.post('/checkin', (req, res) => {
  const { name } = req.body;
  const customer = { id: Date.now(), name };
  queue.push(customer);
  res.json({ position: queue.length, customer });
});

// Get queue
app.get('/queue', (req, res) => {
  res.json({ queue, currentServing });
});

// Barber: serve next
app.post('/next', (req, res) => {
  currentServing = queue.shift() || null;
  res.json({ currentServing, queue });
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));