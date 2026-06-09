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
      });
      console.log('Created users table');
    }

    console.log('Database initialized successfully');
  } catch (err) {
    console.error('Error initializing database:', err);
  }
}

initializeTables();

module.exports = db;