// backend/db.js
const knex = require('knex');

const isProduction = !!process.env.DATABASE_URL;
console.log('Environment:', isProduction ? 'Production' : 'Development');
const db = knex({
  client: isProduction ? 'pg' : 'sqlite3',
  connection: isProduction
    ? {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    }
    : { filename: './data.db' },
  useNullAsDefault: !isProduction,
});

// Automatically create tables if they don't exist
async function initializeTables() {
  try {
    // Users table
    const hasUsers = await db.schema.hasTable('users');
    if (!hasUsers) {
      await db.schema.createTable('users', (table) => {
        table.increments('id').primary();
        table.string('username').unique().notNullable();
        table.string('password_hash').notNullable();
        table.string('email').unique().notNullable();
        table.string('role').defaultTo('user'); // 'admin' or 'user'
        table.timestamp('created_at').defaultTo(db.fn.now());
        table.timestamp('last_updated').defaultTo(db.fn.now());
        table.string('profile_picture_url');
      });
      console.log('Created users table');
    } else {
      const hasProfilePictureUrl = await db.schema.hasColumn('users', 'profile_picture_url');
      if (!hasProfilePictureUrl) {
        await db.schema.alterTable('users', (table) => {
          table.string('profile_picture_url');
        });
        console.log('Added profile_picture_url column to users table');
      }
    }

    const hasLogs = await db.schema.hasTable('logs');
    if (!hasLogs) {
      await db.schema.createTable('logs', (table) => {
        table.increments('id').primary();
        table.integer('user_id').references('id').inTable('users').onDelete('SET NULL');
        table.string('action').notNullable();
        table.string('item');
        table.text('details');
        table.string('status').defaultTo('success');
        table.timestamp('timestamp').defaultTo(db.fn.now());
      });
      console.log('Created logs table');
    }

    console.log('Database initialized successfully');
  } catch (err) {
    console.error('Error initializing database:', err);
  }
}

initializeTables();

module.exports = db;