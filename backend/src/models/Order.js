const { Model } = require('objection');

class Order extends Model {
  static get tableName() {
    return 'orders';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['userId', 'contactId', 'status'],
      properties: {
        id: { type: 'integer' },
        userId: { type: 'integer' },
        contactId: { type: 'integer' },
        orderNumber: { type: 'string' },
        status: { type: 'string', enum: ['pending', 'processing', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded'] },
        subtotal: { type: 'number', minimum: 0 },
        tax: { type: 'number', minimum: 0 },
        shipping: { type: 'number', minimum: 0 },
        discount: { type: 'number', minimum: 0 },
        total: { type: 'number', minimum: 0 },
        currency: { type: 'string', default: 'USD' },
        paymentMethod: { type: 'string' },
        paymentStatus: { type: 'string', enum: ['pending', 'paid', 'failed', 'refunded'] },
        paymentDetails: { type: 'object' },
        shippingAddress: { type: 'object' },
        notes: { type: 'string' },
        metadata: { type: 'object' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
        paidAt: { type: ['string', 'null'], format: 'date-time' },
        shippedAt: { type: ['string', 'null'], format: 'date-time' },
        deliveredAt: { type: ['string', 'null'], format: 'date-time' },
        cancelledAt: { type: ['string', 'null'], format: 'date-time' },
      },
    };
  }

  static get relationMappings() {
    const User = require('./User');
    const Contact = require('./Contact');
    const Product = require('./Product');

    return {
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: 'orders.userId',
          to: 'users.id',
        },
      },
      contact: {
        relation: Model.BelongsToOneRelation,
        modelClass: Contact,
        join: {
          from: 'orders.contactId',
          to: 'contacts.id',
        },
      },
      products: {
        relation: Model.ManyToManyRelation,
        modelClass: Product,
        join: {
          from: 'orders.id',
          through: {
            from: 'order_items.orderId',
            to: 'order_items.productId',
            extra: ['quantity', 'price', 'discount', 'total'],
          },
          to: 'products.id',
        },
      },
    };
  }

  // Generate order number and add timestamps before insert
  async $beforeInsert(context) {
    await super.$beforeInsert(context);
    
    // Generate order number if not provided
    if (!this.orderNumber) {
      this.orderNumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    }
    
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
    
    // Convert paymentDetails to JSON if it's an object
    if (this.paymentDetails && typeof this.paymentDetails === 'object') {
      this.paymentDetails = JSON.stringify(this.paymentDetails);
    }
    
    // Convert shippingAddress to JSON if it's an object
    if (this.shippingAddress && typeof this.shippingAddress === 'object') {
      this.shippingAddress = JSON.stringify(this.shippingAddress);
    }
    
    // Convert metadata to JSON if it's an object
    if (this.metadata && typeof this.metadata === 'object') {
      this.metadata = JSON.stringify(this.metadata);
    }
  }

  // Update timestamps before update
  async $beforeUpdate(opt, context) {
    await super.$beforeUpdate(opt, context);
    
    this.updatedAt = new Date().toISOString();
    
    // Set status-specific timestamps
    if (this.status === 'paid' && !this.paidAt) {
      this.paidAt = new Date().toISOString();
    } else if (this.status === 'shipped' && !this.shippedAt) {
      this.shippedAt = new Date().toISOString();
    } else if (this.status === 'delivered' && !this.deliveredAt) {
      this.deliveredAt = new Date().toISOString();
    } else if (this.status === 'cancelled' && !this.cancelledAt) {
      this.cancelledAt = new Date().toISOString();
    }
    
    // Convert paymentDetails to JSON if it's an object
    if (this.paymentDetails && typeof this.paymentDetails === 'object') {
      this.paymentDetails = JSON.stringify(this.paymentDetails);
    }
    
    // Convert shippingAddress to JSON if it's an object
    if (this.shippingAddress && typeof this.shippingAddress === 'object') {
      this.shippingAddress = JSON.stringify(this.shippingAddress);
    }
    
    // Convert metadata to JSON if it's an object
    if (this.metadata && typeof this.metadata === 'object') {
      this.metadata = JSON.stringify(this.metadata);
    }
  }

  // Parse JSON fields when fetching from database
  $parseDatabaseJson(json) {
    json = super.$parseDatabaseJson(json);
    
    // Parse paymentDetails from JSON string to object
    if (json.paymentDetails && typeof json.paymentDetails === 'string') {
      try {
        json.paymentDetails = JSON.parse(json.paymentDetails);
      } catch (error) {
        json.paymentDetails = {};
      }
    }
    
    // Parse shippingAddress from JSON string to object
    if (json.shippingAddress && typeof json.shippingAddress === 'string') {
      try {
        json.shippingAddress = JSON.parse(json.shippingAddress);
      } catch (error) {
        json.shippingAddress = {};
      }
    }
    
    // Parse metadata from JSON string to object
    if (json.metadata && typeof json.metadata === 'string') {
      try {
        json.metadata = JSON.parse(json.metadata);
      } catch (error) {
        json.metadata = {};
      }
    }
    
    return json;
  }
}

module.exports = { Order };

