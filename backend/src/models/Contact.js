const { Model } = require('objection');

class Contact extends Model {
  static get tableName() {
    return 'contacts';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['userId', 'phone'],
      properties: {
        id: { type: 'integer' },
        userId: { type: 'integer' },
        firstName: { type: 'string' },
        lastName: { type: 'string' },
        phone: { type: 'string' },
        email: { type: ['string', 'null'], format: 'email' },
        source: { type: 'string' },
        optIn: { type: 'boolean', default: false },
        optInDate: { type: ['string', 'null'], format: 'date-time' },
        optOutDate: { type: ['string', 'null'], format: 'date-time' },
        notes: { type: 'string' },
        tags: { type: 'array', items: { type: 'string' } },
        customFields: { type: 'object' },
        lastContactedAt: { type: ['string', 'null'], format: 'date-time' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    };
  }

  static get relationMappings() {
    const User = require('./User');
    const Message = require('./Message');
    const Campaign = require('./Campaign');

    return {
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: 'contacts.userId',
          to: 'users.id',
        },
      },
      messages: {
        relation: Model.HasManyRelation,
        modelClass: Message,
        join: {
          from: 'contacts.id',
          to: 'messages.contactId',
        },
      },
      campaigns: {
        relation: Model.ManyToManyRelation,
        modelClass: Campaign,
        join: {
          from: 'contacts.id',
          through: {
            from: 'campaign_contacts.contactId',
            to: 'campaign_contacts.campaignId',
          },
          to: 'campaigns.id',
        },
      },
    };
  }

  // Add timestamps before insert
  async $beforeInsert(context) {
    await super.$beforeInsert(context);
    
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
    
    // Convert tags to JSON if it's an array
    if (this.tags && Array.isArray(this.tags)) {
      this.tags = JSON.stringify(this.tags);
    }
    
    // Convert customFields to JSON if it's an object
    if (this.customFields && typeof this.customFields === 'object') {
      this.customFields = JSON.stringify(this.customFields);
    }
  }

  // Update timestamps before update
  async $beforeUpdate(opt, context) {
    await super.$beforeUpdate(opt, context);
    
    this.updatedAt = new Date().toISOString();
    
    // Convert tags to JSON if it's an array
    if (this.tags && Array.isArray(this.tags)) {
      this.tags = JSON.stringify(this.tags);
    }
    
    // Convert customFields to JSON if it's an object
    if (this.customFields && typeof this.customFields === 'object') {
      this.customFields = JSON.stringify(this.customFields);
    }
  }

  // Parse JSON fields when fetching from database
  $parseDatabaseJson(json) {
    json = super.$parseDatabaseJson(json);
    
    // Parse tags from JSON string to array
    if (json.tags && typeof json.tags === 'string') {
      try {
        json.tags = JSON.parse(json.tags);
      } catch (error) {
        json.tags = [];
      }
    }
    
    // Parse customFields from JSON string to object
    if (json.customFields && typeof json.customFields === 'string') {
      try {
        json.customFields = JSON.parse(json.customFields);
      } catch (error) {
        json.customFields = {};
      }
    }
    
    return json;
  }
}

module.exports = { Contact };

