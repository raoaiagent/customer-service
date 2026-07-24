const request = require('supertest');
const app = require('../../src/app');
const pool = require('../../src/config/db');
const { initializeDatabase } = require('../../src/config/dbInit');

describe('Customer API Integration Tests', () => {
  beforeAll(async () => {
    try {
      await initializeDatabase();
    } catch (error) {
      console.error('Failed to initialize test database:', error);
      // We don't throw here so that Jest can still report a failure on the tests themselves
    }
  });

  beforeEach(async () => {
    await pool.query('DELETE FROM customers');
  });

  afterAll(async () => {
    await pool.end();
  });

  describe('POST /customers', () => {
    it('should create a new customer with valid data', async () => {
      const res = await request(app)
        .post('/customers')
        .send({ name: 'Integration User', email: 'integration@example.com' });

      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body.name).toBe('Integration User');
      expect(res.body.email).toBe('integration@example.com');
    });

    it('should return 400 when name is missing', async () => {
      const res = await request(app)
        .post('/customers')
        .send({ email: 'missingname@example.com' });

      expect(res.statusCode).toEqual(400);
      expect(res.body.message).toBe('Name and email are required');
    });

    it('should return 400 when email is missing', async () => {
      const res = await request(app)
        .post('/customers')
        .send({ name: 'Missing Email' });

      expect(res.statusCode).toEqual(400);
      expect(res.body.message).toBe('Name and email are required');
    });
  });

  describe('GET /customers', () => {
    it('should return all customers', async () => {
      await pool.query("INSERT INTO customers (name, email) VALUES ('User 1', 'u1@ex.com'), ('User 2', 'u2@ex.com')");

      const res = await request(app).get('/customers');

      expect(res.statusCode).toEqual(200);
      expect(res.body).toBeInstanceOf(Array);
      expect(res.body).toHaveLength(2);
    });

    it('should return an empty array when no customers exist', async () => {
      const res = await request(app).get('/customers');

      expect(res.statusCode).toEqual(200);
      expect(res.body).toEqual([]);
    });
  });

  describe('GET /customers/:id', () => {
    it('should return a customer for a valid ID', async () => {
      const result = await pool.query("INSERT INTO customers (name, email) VALUES ('Found User', 'found@ex.com') RETURNING id");
      const id = result.rows[0].id;

      const res = await request(app).get(`/customers/${id}`);

      expect(res.statusCode).toEqual(200);
      expect(res.body.name).toBe('Found User');
    });

    it('should return 404 for a non-existent ID', async () => {
      const res = await request(app).get('/customers/99999');

      expect(res.statusCode).toEqual(404);
      expect(res.body.message).toBe('Customer not found');
    });
  });

  describe('PUT /customers/:id', () => {
    it('should update an existing customer', async () => {
      const result = await pool.query("INSERT INTO customers (name, email) VALUES ('Old Name', 'old@ex.com') RETURNING id");
      const id = result.rows[0].id;

      const res = await request(app)
        .put(`/customers/${id}`)
        .send({ name: 'New Name', email: 'new@ex.com' });

      expect(res.statusCode).toEqual(200);
      expect(res.body.name).toBe('New Name');
    });

    it('should return 404 when updating non-existent customer', async () => {
      const res = await request(app)
        .put('/customers/99999')
        .send({ name: 'Ghost', email: 'ghost@ex.com' });

      expect(res.statusCode).toEqual(404);
    });

    it('should return 400 when update data is missing fields', async () => {
      const result = await pool.query("INSERT INTO customers (name, email) VALUES ('Test', 'test@ex.com') RETURNING id");
      const id = result.rows[0].id;

      const res = await request(app)
        .put(`/customers/${id}`)
        .send({ name: 'Only Name' });

      expect(res.statusCode).toEqual(400);
    });
  });

  describe('DELETE /customers/:id', () => {
    it('should delete an existing customer', async () => {
      const result = await pool.query("INSERT INTO customers (name, email) VALUES ('To Delete', 'del@ex.com') RETURNING id");
      const id = result.rows[0].id;

      const res = await request(app).delete(`/customers/${id}`);

      expect(res.statusCode).toEqual(204);

      const check = await pool.query('SELECT * FROM customers WHERE id = $1', [id]);
      expect(check.rows).toHaveLength(0);
    });

    it('should return 404 when deleting non-existent customer', async () => {
      const res = await request(app).delete('/customers/99999');

      expect(res.statusCode).toEqual(404);
    });
  });
});
