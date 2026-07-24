const pool = require('./db');

const initializeDatabase = async () => {
  try {
    const queryText = `
      CREATE TABLE IF NOT EXISTS customers (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL
      );
    `;
    await pool.query(queryText);
    console.log('Database initialized: customers table verified/created.');
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
};

module.exports = {
  initializeDatabase,
};
