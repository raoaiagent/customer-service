const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER || 'myuser',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'customers',
  password: process.env.DB_PASSWORD || 'mypassword',
  port: parseInt(process.env.DB_PORT, 10) || 5432,
});

pool.on("connect",()=>{
  console.log("connected with db");
})
module.exports = pool;
