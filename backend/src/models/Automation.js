const { Model } = require('objection');

class Automation extends Model {
  static get tableName() {
    return 'automations';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['userId', 'name'],
      properties: {
        id: { type: 'integer' },
        userId: { type: 'integer' },
        name: { type: 'string' },
        description: { type: 'string' },
        status: { type: 'string', enum: ['draft', 'active', 'paused', 'archived'] },
        triggerType: { type: 'string', enum: ['keyword', 'event', 'schedule', 'api'] },
        triggerConfig: { type: 'object' },
        steps: { type: 'array', items: { type: 'object' } },
        stats: { type: 'object' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
      },
    };
  }

  static get relationMappings() {
    const User = require('./User');
    const Message = require('./Message');

    return {
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: 'automations.userId',
          to: 'users.id',
        },
      },
      messages: {
        relation: Model.HasManyRelation,
        modelClass: Message,
        join: {
          from: 'automations.id',
          to: 'messages.automationId',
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
      triggered: 0,
      completed: 0,
      failed: 0,
    });
    
    // Convert triggerConfig to JSON if it's an object
    if (this.triggerConfig && typeof this.triggerConfig === 'object') {
      this.triggerConfig = JSON.stringify(this.triggerConfig);
    }
    
    // Convert steps to JSON if it's an array
    if (this.steps && Array.isArray(this.steps)) {
      this.steps = JSON.stringify(this.steps);
    }
  }

  // Update timestamps before update
  async $beforeUpdate(opt, context) {
    await super.$beforeUpdate(opt, context);
    
    this.updatedAt = new Date().toISOString();
    
    // Convert triggerConfig to JSON if it's an object
    if (this.triggerConfig && typeof this.triggerConfig === 'object') {
      this.triggerConfig = JSON.stringify(this.triggerConfig);
    }
    
    // Convert steps to JSON if it's an array
    if (this.steps && Array.isArray(this.steps)) {
      this.steps = JSON.stringify(this.steps);
    }
    
    // Convert stats to JSON if it's an object
    if (this.stats && typeof this.stats === 'object') {
      this.stats = JSON.stringify(this.stats);
    }
  }

  // Parse JSON fields when fetching from database
  $parseDatabaseJson(json) {
    json = super.$parseDatabaseJson(json);
    
    // Parse triggerConfig from JSON string to object
    if (json.triggerConfig && typeof json.triggerConfig === 'string') {
      try {
        json.triggerConfig = JSON.parse(json.triggerConfig);
      } catch (error) {
        json.triggerConfig = {};
      }
    }
    
    // Parse steps from JSON string to array
    if (json.steps && typeof json.steps === 'string') {
      try {
        json.steps = JSON.parse(json.steps);
      } catch (error) {
        json.steps = [];
      }
    }
    
    // Parse stats from JSON string to object
    if (json.stats && typeof json.stats === 'string') {
      try {
        json.stats = JSON.parse(json.stats);
      } catch (error) {
        json.stats = {
          triggered: 0,
          completed: 0,
          failed: 0,
        };
      }
    }
    
    return json;
  }
}

module.exports = { Automation };

