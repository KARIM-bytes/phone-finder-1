const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

const db = new sqlite3.Database('./phones.db');
const raw = fs.readFileSync('../attached_assets/output.json', 'utf-8');
const data = JSON.parse(raw);

db.serialize(() => {
  db.run('DROP TABLE IF EXISTS phones');
  db.run(`CREATE TABLE phones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT,
    name TEXT,
    qualities TEXT,
    price INTEGER
  )`);

  let currentCategory = '';
  for (const row of data) {
    // Find category rows
    if (row['Price upto \u20b915000'] && !row['Unnamed: 1'] && !row['Unnamed: 2']) {
      currentCategory = row['Price upto \u20b915000'].trim();
      continue;
    }
    // Find phone rows
    if (
      row['Price upto \u20b915000'] &&
      row['Unnamed: 1'] &&
      row['Unnamed: 2'] &&
      !row['Price upto \u20b915000'].toLowerCase().includes('mobile') &&
      !row['Unnamed: 1'].toLowerCase().includes('qualities')
    ) {
      db.run(
        'INSERT INTO phones (category, name, qualities, price) VALUES (?, ?, ?, ?)',
        [
          currentCategory,
          row['Price upto \u20b915000'].trim(),
          row['Unnamed: 1'].trim(),
          parseInt(row['Unnamed: 2'].toString().replace(/[^\d]/g, '')) || 0
        ]
      );
    }
  }
});

db.close(); 