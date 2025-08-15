/**
 * Seed contacts table with sample data
 */
exports.seed = async function(knex) {
  // Delete all existing entries
  await knex('contacts').del();
  
  // Get admin user ID
  const adminUser = await knex('users').where({ email: 'admin@safehaven.ai' }).first();
  
  if (!adminUser) {
    console.error('Admin user not found. Please run the users seed first.');
    return;
  }
  
  // Sample tags and custom fields
  const sampleTags1 = JSON.stringify(['lead', 'interested', 'follow-up']);
  const sampleTags2 = JSON.stringify(['customer', 'premium', 'active']);
  const sampleTags3 = JSON.stringify(['lead', 'cold', 'unresponsive']);
  
  const sampleCustomFields1 = JSON.stringify({
    company: 'Acme Inc.',
    position: 'Marketing Manager',
    leadSource: 'Website',
    budget: '$5000',
  });
  
  const sampleCustomFields2 = JSON.stringify({
    company: 'XYZ Corp',
    position: 'CEO',
    leadSource: 'Referral',
    interests: ['Marketing', 'Automation'],
  });
  
  const sampleCustomFields3 = JSON.stringify({
    company: 'ABC Ltd',
    position: 'Sales Director',
    leadSource: 'LinkedIn',
    interests: ['WhatsApp Marketing'],
  });
  
  // Insert seed entries
  await knex('contacts').insert([
    {
      userId: adminUser.id,
      firstName: 'John',
      lastName: 'Doe',
      phone: '+12025550108',
      email: 'john.doe@example.com',
      source: 'Website',
      optIn: true,
      optInDate: new Date().toISOString(),
      notes: 'Interested in WhatsApp marketing solutions',
      tags: sampleTags1,
      customFields: sampleCustomFields1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      userId: adminUser.id,
      firstName: 'Jane',
      lastName: 'Smith',
      phone: '+12025550109',
      email: 'jane.smith@example.com',
      source: 'Referral',
      optIn: true,
      optInDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
      notes: 'Premium customer, interested in automation',
      tags: sampleTags2,
      customFields: sampleCustomFields2,
      lastContactedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days ago
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    },
    {
      userId: adminUser.id,
      firstName: 'Robert',
      lastName: 'Johnson',
      phone: '+12025550110',
      email: 'robert.johnson@example.com',
      source: 'LinkedIn',
      optIn: false,
      notes: 'Cold lead, needs follow-up',
      tags: sampleTags3,
      customFields: sampleCustomFields3,
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days ago
      updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days ago
    },
  ]);
};

