const pool = require('../../src/config/db');
const customerService = require('../../src/services/customerService');
const Customer = require('../../src/models/customerModel');

jest.mock('../../src/config/db', () => ({
  query: jest.fn()
}));

describe('CustomerService Unit Tests', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllCustomers', () => {
    it('should return a list of customers in JSON format', async () => {
      const mockRows = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
      ];
      pool.query.mockResolvedValueOnce({ rows: mockRows });

      const result = await customerService.getAllCustomers();

      expect(pool.query).toHaveBeenCalledWith('SELECT id, name, email FROM customers');
      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({ id: 1, name: 'John Doe', email: 'john@example.com' });
    });

    it('should return an empty array when no customers exist', async () => {
      pool.query.mockResolvedValueOnce({ rows: [] });

      const result = await customerService.getAllCustomers();

      expect(result).toEqual([]);
    });
  });

  describe('getCustomerById', () => {
    it('should return a customer when a valid ID is provided', async () => {
      const mockRow = { id: 1, name: 'John Doe', email: 'john@example.com' };
      pool.query.mockResolvedValueOnce({ rows: [mockRow] });

      const result = await customerService.getCustomerById(1);

      expect(pool.query).toHaveBeenCalledWith('SELECT id, name, email FROM customers WHERE id = $1', [1]);
      expect(result).toEqual({ id: 1, name: 'John Doe', email: 'john@example.com' });
    });

    it('should return null when customer is not found', async () => {
      pool.query.mockResolvedValueOnce({ rows: [] });

      const result = await customerService.getCustomerById(999);

      expect(result).toBeNull();
    });
  });

  describe('addCustomer', () => {
    it('should create and return a new customer', async () => {
      const mockRow = { id: 1, name: 'New User', email: 'new@example.com' };
      pool.query.mockResolvedValueOnce({ rows: [mockRow] });

      const result = await customerService.addCustomer({ name: 'New User', email: 'new@example.com' });

      expect(pool.query).toHaveBeenCalledWith(
        'INSERT INTO customers (name, email) VALUES ($1, $2) RETURNING id, name, email',
        ['New User', 'new@example.com']
      );
      expect(result).toEqual({ id: 1, name: 'New User', email: 'new@example.com' });
    });
  });

  describe('updateCustomer', () => {
    it('should update and return the customer if found', async () => {
      const mockRow = { id: 1, name: 'Updated Name', email: 'updated@example.com' };
      pool.query.mockResolvedValueOnce({ rows: [mockRow] });

      const result = await customerService.updateCustomer(1, { name: 'Updated Name', email: 'updated@example.com' });

      expect(pool.query).toHaveBeenCalledWith(
        'UPDATE customers SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email',
        ['Updated Name', 'updated@example.com', 1]
      );
      expect(result).toEqual({ id: 1, name: 'Updated Name', email: 'updated@example.com' });
    });

    it('should return null if the customer to update is not found', async () => {
      pool.query.mockResolvedValueOnce({ rows: [] });

      const result = await customerService.updateCustomer(999, { name: 'Name', email: 'email' });

      expect(result).toBeNull();
    });
  });

  describe('deleteCustomer', () => {
    it('should return true when a customer is successfully deleted', async () => {
      pool.query.mockResolvedValueOnce({ rowCount: 1 });

      const result = await customerService.deleteCustomer(1);

      expect(pool.query).toHaveBeenCalledWith('DELETE FROM customers WHERE id = $1', [1]);
      expect(result).toBe(true);
    });

    it('should return false when customer is not found for deletion', async () => {
      pool.query.mockResolvedValueOnce({ rowCount: 0 });

      const result = await customerService.deleteCustomer(999);

      expect(result).toBe(false);
    });
  });
});
