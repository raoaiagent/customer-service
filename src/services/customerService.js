const pool = require('../config/db');
const Customer = require('../models/customerModel');

const getAllCustomers = async () => {
  const result = await pool.query('SELECT id, name, email FROM customers');
  return result.rows.map(row => new Customer(row.id, row.name, row.email).toJSON());
};

const getCustomerById = async (id) => {
  const result = await pool.query('SELECT id, name, email FROM customers WHERE id = $1', [id]);
  if (result.rows.length === 0) return null;
  const row = result.rows[0];
  return new Customer(row.id, row.name, row.email).toJSON();
};

const addCustomer = async (customerData) => {
  const { name, email } = customerData;
  const result = await pool.query(
    'INSERT INTO customers (name, email) VALUES ($1, $2) RETURNING id, name, email',
    [name, email]
  );
  const row = result.rows[0];
  return new Customer(row.id, row.name, row.email).toJSON();
};

const updateCustomer = async (id, customerData) => {
  const { name, email } = customerData;
  const result = await pool.query(
    'UPDATE customers SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email',
    [name, email, id]
  );
  if (result.rows.length === 0) return null;
  const row = result.rows[0];
  return new Customer(row.id, row.name, row.email).toJSON();
};

const deleteCustomer = async (id) => {
  const result = await pool.query('DELETE FROM customers WHERE id = $1', [id]);
  return result.rowCount > 0;
};

module.exports = {
  getAllCustomers,
  getCustomerById,
  addCustomer,
  updateCustomer,
  deleteCustomer,
};
