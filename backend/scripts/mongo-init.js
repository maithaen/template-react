// MongoDB initialization script
// This script runs when the MongoDB container is first started

db = db.getSiblingDB('template_react');

// Create users collection with indexes
db.createCollection('users');

db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ created_at: -1 });

// Create a default admin user (password: admin123)
// Password hash is bcrypt of 'admin123'
db.users.insertOne({
  name: 'Admin',
  email: 'admin@example.com',
  password: '$2a$10$rQEYoCf7qHosmBT/vJPq3.Kg5vFVuN5yZqJvHNZJqLqvFgLqLhF0e',
  role: 'admin',
  status: 'active',
  created_at: new Date(),
  updated_at: new Date()
});

print('✅ Database initialized with default admin user');
print('📧 Email: admin@example.com');
print('🔑 Password: admin123');
