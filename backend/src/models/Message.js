const { Model } = require('objection');

class Message extends Model {
  static get tableName() {
    return 'messages';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['userId', 'channel', 'direction'],
      properties: {
        id: { type: 'integer' },
        userId: { type: 'integer' },
        contactId: { type: ['integer', 'null'] },
        campaignId: { type: ['integer', 'null'] },
        automationId: { type: ['integer', 'null'] },
        channel: { type: 'string', enum: ['whatsapp', 'telegram', 'sms', 'email', 'instagram'] },
        direction: { type: 'string', enum: ['inbound', 'outbound'] },
        status: { type: 'string', enum: ['pending', 'sent', 'delivered', 'read', 'failed'] },
        content: { type: 'string' },
        mediaUrls: { type: 'array', items: { type: 'string' } },
        metadata: { type: 'object' },
        sentAt: { type: ['string', 'null'], format: 'date-time' },
        deliveredAt: { type: ['string', 'null'], format: 'date-time' },
        readAt: { type: ['string', 'null'], format: 'date-time' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    };
  }

  static get relationMappings() {
    const User = require('./User');
    const Contact = require('./Contact');
    const Campaign = require('./Campaign');
    const Automation = require('./Automation');

    return {
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: 'messages.userId',
          to: 'users.id',
        },
      },
      contact: {
        relation: Model.BelongsToOneRelation,
        modelClass: Contact,
        join: {
          from: 'messages.contactId',
          to: 'contacts.id',
        },
      },
      campaign: {
        relation: Model.BelongsToOneRelation,
        modelClass: Campaign,
        join: {
          from: 'messages.campaignId',
          to: 'campaigns.id',
        },
      },
      automation: {
        relation: Model.BelongsToOneRelation,
        modelClass: Automation,
        join: {
          from: 'messages.automationId',
          to: 'automations.id',
        },
      },
    };
  }

  // Add timestamps before insert
  async $beforeInsert(context) {
    await super.$beforeInsert(context);
    
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
    
    // Convert mediaUrls to JSON if it's an array
    if (this.mediaUrls && Array.isArray(this.mediaUrls)) {
      this.mediaUrls = JSON.stringify(this.mediaUrls);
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
    
    // Convert mediaUrls to JSON if it's an array
    if (this.mediaUrls && Array.isArray(this.mediaUrls)) {
      this.mediaUrls = JSON.stringify(this.mediaUrls);
    }
    
    // Convert metadata to JSON if it's an object
    if (this.metadata && typeof this.metadata === 'object') {
      this.metadata = JSON.stringify(this.metadata);
    }
  }

  // Parse JSON fields when fetching from database
  $parseDatabaseJson(json) {
    json = super.$parseDatabaseJson(json);
    
    // Parse mediaUrls from JSON string to array
    if (json.mediaUrls && typeof json.mediaUrls === 'string') {
      try {
        json.mediaUrls = JSON.parse(json.mediaUrls);
      } catch (error) {
        json.mediaUrls = [];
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

module.exports = { Message };

