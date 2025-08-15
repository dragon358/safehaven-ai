const { Model } = require('objection');

class Campaign extends Model {
  static get tableName() {
    return 'campaigns';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['userId', 'name', 'channel'],
      properties: {
        id: { type: 'integer' },
        userId: { type: 'integer' },
        name: { type: 'string' },
        description: { type: 'string' },
        channel: { type: 'string', enum: ['whatsapp', 'telegram', 'sms', 'email', 'instagram', 'multi'] },
        status: { type: 'string', enum: ['draft', 'scheduled', 'active', 'paused', 'completed', 'cancelled'] },
        content: { type: 'string' },
        mediaUrls: { type: 'array', items: { type: 'string' } },
        segmentationRules: { type: 'object' },
        scheduledAt: { type: ['string', 'null'], format: 'date-time' },
        completedAt: { type: ['string', 'null'], format: 'date-time' },
        stats: { type: 'object' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    };
  }

  static get relationMappings() {
    const User = require('./User');
    const Contact = require('./Contact');
    const Message = require('./Message');

    return {
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: 'campaigns.userId',
          to: 'users.id',
        },
      },
      contacts: {
        relation: Model.ManyToManyRelation,
        modelClass: Contact,
        join: {
          from: 'campaigns.id',
          through: {
            from: 'campaign_contacts.campaignId',
            to: 'campaign_contacts.contactId',
            extra: ['status', 'sentAt', 'deliveredAt', 'readAt', 'clickedAt'],
          },
          to: 'contacts.id',
        },
      },
      messages: {
        relation: Model.HasManyRelation,
        modelClass: Message,
        join: {
          from: 'campaigns.id',
          to: 'messages.campaignId',
        },
      },
    };
  }

  // Add timestamps before insert
  async $beforeInsert(context) {
    await super.$beforeInsert(context);
    
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
    
    // Initialize stats object
    this.stats = JSON.stringify({
      total: 0,
      sent: 0,
      delivered: 0,
      read: 0,
      clicked: 0,
      failed: 0,
      responses: 0,
    });
    
    // Convert mediaUrls to JSON if it's an array
    if (this.mediaUrls && Array.isArray(this.mediaUrls)) {
      this.mediaUrls = JSON.stringify(this.mediaUrls);
    }
    
    // Convert segmentationRules to JSON if it's an object
    if (this.segmentationRules && typeof this.segmentationRules === 'object') {
      this.segmentationRules = JSON.stringify(this.segmentationRules);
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
    
    // Convert segmentationRules to JSON if it's an object
    if (this.segmentationRules && typeof this.segmentationRules === 'object') {
      this.segmentationRules = JSON.stringify(this.segmentationRules);
    }
    
    // Convert stats to JSON if it's an object
    if (this.stats && typeof this.stats === 'object') {
      this.stats = JSON.stringify(this.stats);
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
    
    // Parse segmentationRules from JSON string to object
    if (json.segmentationRules && typeof json.segmentationRules === 'string') {
      try {
        json.segmentationRules = JSON.parse(json.segmentationRules);
      } catch (error) {
        json.segmentationRules = {};
      }
    }
    
    // Parse stats from JSON string to object
    if (json.stats && typeof json.stats === 'string') {
      try {
        json.stats = JSON.parse(json.stats);
      } catch (error) {
        json.stats = {
          total: 0,
          sent: 0,
          delivered: 0,
          read: 0,
          clicked: 0,
          failed: 0,
          responses: 0,
        };
      }
    }
    
    return json;
  }
}

module.exports = { Campaign };

