/**
 * Initial database schema migration
 */
exports.up = function(knex) {
  return knex.schema
    // Users table
    .createTable('users', (table) => {
      table.increments('id').primary();
      table.string('email').notNullable().unique();
      table.string('password').notNullable();
      table.string('firstName').notNullable();
      table.string('lastName').notNullable();
      table.enum('role', ['admin', 'manager', 'agent', 'user']).defaultTo('user');
      table.enum('status', ['active', 'inactive', 'suspended']).defaultTo('active');
      table.timestamp('lastLogin');
      table.timestamps(true, true);
    })
    
    // Contacts table
    .createTable('contacts', (table) => {
      table.increments('id').primary();
      table.integer('userId').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.string('firstName');
      table.string('lastName');
      table.string('phone').notNullable();
      table.string('email');
      table.string('source');
      table.boolean('optIn').defaultTo(false);
      table.timestamp('optInDate');
      table.timestamp('optOutDate');
      table.text('notes');
      table.json('tags');
      table.json('customFields');
      table.timestamp('lastContactedAt');
      table.timestamps(true, true);
      
      // Add index for phone number lookups
      table.index('phone');
    })
    
    // Messages table
    .createTable('messages', (table) => {
      table.increments('id').primary();
      table.integer('userId').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.integer('contactId').unsigned().references('id').inTable('contacts').onDelete('SET NULL');
      table.integer('campaignId').unsigned();
      table.integer('automationId').unsigned();
      table.enum('channel', ['whatsapp', 'telegram', 'sms', 'email', 'instagram']).notNullable();
      table.enum('direction', ['inbound', 'outbound']).notNullable();
      table.enum('status', ['pending', 'sent', 'delivered', 'read', 'failed']).defaultTo('pending');
      table.text('content');
      table.json('mediaUrls');
      table.json('metadata');
      table.timestamp('sentAt');
      table.timestamp('deliveredAt');
      table.timestamp('readAt');
      table.timestamps(true, true);
      
      // Add indexes for common queries
      table.index(['contactId', 'createdAt']);
      table.index(['campaignId', 'status']);
    })
    
    // Campaigns table
    .createTable('campaigns', (table) => {
      table.increments('id').primary();
      table.integer('userId').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.string('name').notNullable();
      table.text('description');
      table.enum('channel', ['whatsapp', 'telegram', 'sms', 'email', 'instagram', 'multi']).notNullable();
      table.enum('status', ['draft', 'scheduled', 'active', 'paused', 'completed', 'cancelled']).defaultTo('draft');
      table.text('content');
      table.json('mediaUrls');
      table.json('segmentationRules');
      table.timestamp('scheduledAt');
      table.timestamp('completedAt');
      table.json('stats');
      table.timestamps(true, true);
    })
    
    // Campaign Contacts junction table
    .createTable('campaign_contacts', (table) => {
      table.increments('id').primary();
      table.integer('campaignId').unsigned().references('id').inTable('campaigns').onDelete('CASCADE');
      table.integer('contactId').unsigned().references('id').inTable('contacts').onDelete('CASCADE');
      table.enum('status', ['pending', 'sent', 'delivered', 'read', 'clicked', 'responded', 'failed']).defaultTo('pending');
      table.timestamp('sentAt');
      table.timestamp('deliveredAt');
      table.timestamp('readAt');
      table.timestamp('clickedAt');
      table.timestamps(true, true);
      
      // Add unique constraint to prevent duplicates
      table.unique(['campaignId', 'contactId']);
    })
    
    // Automations table
    .createTable('automations', (table) => {
      table.increments('id').primary();
      table.integer('userId').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.string('name').notNullable();
      table.text('description');
      table.enum('status', ['draft', 'active', 'paused', 'archived']).defaultTo('draft');
      table.enum('triggerType', ['keyword', 'event', 'schedule', 'api']).notNullable();
      table.json('triggerConfig');
      table.json('steps');
      table.json('stats');
      table.timestamps(true, true);
    })
    
    // Products table
    .createTable('products', (table) => {
      table.increments('id').primary();
      table.integer('userId').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.string('name').notNullable();
      table.text('description');
      table.decimal('price', 10, 2).notNullable();
      table.string('currency').defaultTo('USD');
      table.string('sku');
      table.json('imageUrls');
      table.string('category');
      table.json('tags');
      table.json('attributes');
      table.enum('status', ['active', 'inactive', 'draft', 'archived']).defaultTo('active');
      table.integer('inventory').defaultTo(0);
      table.timestamps(true, true);
      
      // Add index for common queries
      table.index(['category', 'status']);
    })
    
    // Orders table
    .createTable('orders', (table) => {
      table.increments('id').primary();
      table.integer('userId').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.integer('contactId').unsigned().references('id').inTable('contacts').onDelete('SET NULL');
      table.string('orderNumber').unique();
      table.enum('status', ['pending', 'processing', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded']).defaultTo('pending');
      table.decimal('subtotal', 10, 2).notNullable();
      table.decimal('tax', 10, 2).defaultTo(0);
      table.decimal('shipping', 10, 2).defaultTo(0);
      table.decimal('discount', 10, 2).defaultTo(0);
      table.decimal('total', 10, 2).notNullable();
      table.string('currency').defaultTo('USD');
      table.string('paymentMethod');
      table.enum('paymentStatus', ['pending', 'paid', 'failed', 'refunded']).defaultTo('pending');
      table.json('paymentDetails');
      table.json('shippingAddress');
      table.text('notes');
      table.json('metadata');
      table.timestamp('paidAt');
      table.timestamp('shippedAt');
      table.timestamp('deliveredAt');
      table.timestamp('cancelledAt');
      table.timestamps(true, true);
      
      // Add index for common queries
      table.index(['contactId', 'status']);
      table.index('orderNumber');
    })
    
    // Order Items junction table
    .createTable('order_items', (table) => {
      table.increments('id').primary();
      table.integer('orderId').unsigned().references('id').inTable('orders').onDelete('CASCADE');
      table.integer('productId').unsigned().references('id').inTable('products').onDelete('SET NULL');
      table.integer('quantity').notNullable();
      table.decimal('price', 10, 2).notNullable();
      table.decimal('discount', 10, 2).defaultTo(0);
      table.decimal('total', 10, 2).notNullable();
      table.timestamps(true, true);
      
      // Add unique constraint to prevent duplicates
      table.unique(['orderId', 'productId']);
    });
};

exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('order_items')
    .dropTableIfExists('orders')
    .dropTableIfExists('products')
    .dropTableIfExists('automations')
    .dropTableIfExists('campaign_contacts')
    .dropTableIfExists('campaigns')
    .dropTableIfExists('messages')
    .dropTableIfExists('contacts')
    .dropTableIfExists('users');
};

