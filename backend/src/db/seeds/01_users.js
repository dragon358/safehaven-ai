const bcrypt = require('bcryptjs');

/**
 * Seed users table with initial admin user
 */
exports.seed = async function(knex) {
  // Delete all existing entries
  await knex('users').del();
  
  // Create hashed password for admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  // Insert seed entries
  await knex('users').insert([
    {
      email: 'admin@safehaven.ai',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      email: 'manager@safehaven.ai',
      password: hashedPassword,
      firstName: 'Manager',
      lastName: 'User',
      role: 'manager',
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      email: 'agent@safehaven.ai',
      password: hashedPassword,
      firstName: 'Agent',
      lastName: 'User',
      role: 'agent',
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);
};

