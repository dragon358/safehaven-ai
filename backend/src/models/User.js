const { Model } = require('objection');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class User extends Model {
  static get tableName() {
    return 'users';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['email', 'password', 'firstName', 'lastName'],
      properties: {
        id: { type: 'integer' },
        email: { type: 'string', format: 'email' },
        password: { type: 'string', minLength: 6 },
        firstName: { type: 'string', minLength: 1 },
        lastName: { type: 'string', minLength: 1 },
        role: { type: 'string', enum: ['admin', 'manager', 'agent', 'user'] },
        status: { type: 'string', enum: ['active', 'inactive', 'suspended'] },
        lastLogin: { type: ['string', 'null'], format: 'date-time' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    };
  }

  static get relationMappings() {
    const Contact = require('./Contact');
    const Campaign = require('./Campaign');
    const Message = require('./Message');

    return {
      contacts: {
        relation: Model.HasManyRelation,
        modelClass: Contact,
        join: {
          from: 'users.id',
          to: 'contacts.userId',
        },
      },
      campaigns: {
        relation: Model.HasManyRelation,
        modelClass: Campaign,
        join: {
          from: 'users.id',
          to: 'campaigns.userId',
        },
      },
      messages: {
        relation: Model.HasManyRelation,
        modelClass: Message,
        join: {
          from: 'users.id',
          to: 'messages.userId',
        },
      },
    };
  }

  // Hash password before insert
  async $beforeInsert(context) {
    await super.$beforeInsert(context);
    
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10);
    }
    
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  // Hash password before update if it's changed
  async $beforeUpdate(opt, context) {
    await super.$beforeUpdate(opt, context);
    
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10);
    }
    
    this.updatedAt = new Date().toISOString();
  }

  // Remove sensitive fields when converting to JSON
  $formatJson(json) {
    json = super.$formatJson(json);
    delete json.password;
    return json;
  }

  // Check if password matches
  async verifyPassword(password) {
    return bcrypt.compare(password, this.password);
  }

  // Generate JWT token
  generateToken() {
    return jwt.sign(
      { 
        id: this.id,
        email: this.email,
        role: this.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRY || '7d' }
    );
  }
}

module.exports = { User };

