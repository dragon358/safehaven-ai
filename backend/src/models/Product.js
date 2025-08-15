const { Model } = require('objection');

class Product extends Model {
  static get tableName() {
    return 'products';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['userId', 'name', 'price'],
      properties: {
        id: { type: 'integer' },
        userId: { type: 'integer' },
        name: { type: 'string' },
        description: { type: 'string' },
        price: { type: 'number', minimum: 0 },
        currency: { type: 'string', default: 'USD' },
        sku: { type: 'string' },
        imageUrls: { type: 'array', items: { type: 'string' } },
        category: { type: 'string' },
        tags: { type: 'array', items: { type: 'string' } },
        attributes: { type: 'object' },
        status: { type: 'string', enum: ['active', 'inactive', 'draft', 'archived'] },
        inventory: { type: 'integer', minimum: 0 },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    };
  }

  static get relationMappings() {
    const User = require('./User');
    const Order = require('./Order');

    return {
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: 'products.userId',
          to: 'users.id',
        },
      },
      orders: {
        relation: Model.ManyToManyRelation,
        modelClass: Order,
        join: {
          from: 'products.id',
          through: {
            from: 'order_items.productId',
            to: 'order_items.orderId',
            extra: ['quantity', 'price', 'discount', 'total'],
          },
          to: 'orders.id',
        },
      },
    };
  }

  // Add timestamps before insert
  async $beforeInsert(context) {
    await super.$beforeInsert(context);
    
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
    
    // Convert imageUrls to JSON if it's an array
    if (this.imageUrls && Array.isArray(this.imageUrls)) {
      this.imageUrls = JSON.stringify(this.imageUrls);
    }
    
    // Convert tags to JSON if it's an array
    if (this.tags && Array.isArray(this.tags)) {
      this.tags = JSON.stringify(this.tags);
    }
    
    // Convert attributes to JSON if it's an object
    if (this.attributes && typeof this.attributes === 'object') {
      this.attributes = JSON.stringify(this.attributes);
    }
  }

  // Update timestamps before update
  async $beforeUpdate(opt, context) {
    await super.$beforeUpdate(opt, context);
    
    this.updatedAt = new Date().toISOString();
    
    // Convert imageUrls to JSON if it's an array
    if (this.imageUrls && Array.isArray(this.imageUrls)) {
      this.imageUrls = JSON.stringify(this.imageUrls);
    }
    
    // Convert tags to JSON if it's an array
    if (this.tags && Array.isArray(this.tags)) {
      this.tags = JSON.stringify(this.tags);
    }
    
    // Convert attributes to JSON if it's an object
    if (this.attributes && typeof this.attributes === 'object') {
      this.attributes = JSON.stringify(this.attributes);
    }
  }

  // Parse JSON fields when fetching from database
  $parseDatabaseJson(json) {
    json = super.$parseDatabaseJson(json);
    
    // Parse imageUrls from JSON string to array
    if (json.imageUrls && typeof json.imageUrls === 'string') {
      try {
        json.imageUrls = JSON.parse(json.imageUrls);
      } catch (error) {
        json.imageUrls = [];
      }
    }
    
    // Parse tags from JSON string to array
    if (json.tags && typeof json.tags === 'string') {
      try {
        json.tags = JSON.parse(json.tags);
      } catch (error) {
        json.tags = [];
      }
    }
    
    // Parse attributes from JSON string to object
    if (json.attributes && typeof json.attributes === 'string') {
      try {
        json.attributes = JSON.parse(json.attributes);
      } catch (error) {
        json.attributes = {};
      }
    }
    
    return json;
  }
}

module.exports = { Product };

