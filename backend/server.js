const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS contact_submissions (
      id SERIAL PRIMARY KEY,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      company VARCHAR(255),
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('✅ Database ready!');
}

initDB();

app.post('/api/contact', async (req, res) => {
  const { firstName, lastName, email, phone, company, message } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO contact_submissions 
        (first_name, last_name, email, phone, company, message) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [firstName, lastName, email, phone, company || '', message]
    );
    res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('DB Error:', error);
    res.status(500).json({ success: false, message: 'Something went wrong' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});