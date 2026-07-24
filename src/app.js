const express = require('express');
const morgan = require('morgan');
const customerRoutes = require('./routes/customerRoutes');

const app = express();

app.use(morgan('dev'));
app.use(express.json());

// Mount the customer service routes under /customers
app.use('/customers', customerRoutes);

app.get('/', (req, res) => {
  res.send('Customer Service API is running!');
});

module.exports = app;
