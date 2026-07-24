class Customer {
  /**
   * @param {string} id
   * @param {string} name
   * @param {string} email
   */
  constructor(id, name, email) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  /**
   * Formats the customer data for a JSON response
   * @returns {object}
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
    };
  }
}

module.exports = Customer;
