const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');
const app = express();
const db = new sqlite3.Database('./phones.db');
app.use(cors());
app.use(express.json());

// Get phone recommendations by budget and preference
app.get('/api/recommendations', (req, res) => {
  const { min, max, preference } = req.query;
  let query = 'SELECT * FROM phones WHERE price >= ? AND price <= ?';
  let params = [parseInt(min) || 0, parseInt(max) || 100000];
  if (preference) {
    query += ' AND TRIM(category) = ?';
    params.push(preference.trim());
  }
  console.log('SQL:', query, 'PARAMS:', params);
  db.all(query, params, (err, rows) => {
    if (err) {
      console.error('DB ERROR:', err);
      return res.status(500).json({ error: err.message });
    }
    console.log('RESULT COUNT:', rows.length);
    res.json(rows);
  });
});

// Get phone details by id
app.get('/api/phones/:id', (req, res) => {
  db.get('SELECT * FROM phones WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row);
  });
});

// Delete a phone by id
app.delete('/api/phones/:id', (req, res) => {
  db.run('DELETE FROM phones WHERE id = ?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

// Add a new phone
app.post('/api/phones', (req, res) => {
  const { category, name, qualities, price } = req.body;
  db.run(
    'INSERT INTO phones (category, name, qualities, price) VALUES (?, ?, ?, ?)',
    [category, name, qualities, price],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// Serve static files from the React app (Vite output is dist/public)
app.use(express.static(path.join(__dirname, '../dist/public')));

// Fallback: serve index.html for any non-API route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/public/index.html'));
});

app.listen(3001, () => console.log('Backend running on http://localhost:3001')); 