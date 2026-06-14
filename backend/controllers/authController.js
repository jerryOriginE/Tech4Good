// backend/controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');
const logEvent = require('../utils/logger');
const SECRET_KEY = process.env.JWT_SECRET || 'balam-secret-key';

function getDefaultEmail(username, fallbackDomain = 'example.com') {
  return `${username}@${fallbackDomain}`;
}

async function ensureAdminUser() {
  try {
    const existingAdmin = await db('users').where({ role: 'admin' }).first();
    console.log('Checking for existing admin user...');
    if (!existingAdmin) {
      console.log('No admin user found. Creating default admin user...');
      const adminUsername = process.env.ADMIN_USERNAME || 'admin';
      const adminEmail = process.env.ADMIN_EMAIL || getDefaultEmail(adminUsername);
      const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin1233', 10);
      await db('users').insert({
        username: adminUsername,
        email: adminEmail,
        password_hash: hash,
        role: 'admin',
      });
      console.log('Admin user created automatically!');
    }
  } catch (err) {
    console.error('Error ensuring admin user:', err);
  }
}

async function login(req, res) {
  const { username, password } = req.body;
  try {
    const user = await db('users').where({ username }).first();
    if (!user) return res.status(401).json({ message: 'Invalid username or password' });

    const valid = bcrypt.compareSync(password, user.password_hash);
    if (!valid) return res.status(401).json({ message: 'Invalid username or password' });

    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token, role: user.role, username: user.username, id: user.id });
    //logEvent(user.id, 'login', username, 'User logged in');
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Database error' });
    logEvent(null, 'login', username, `Error: ${err.message}`, 'error');
  }
}

async function register(req, res) {
  const { username, password, email } = req.body;
  try {
    const passwordHash = bcrypt.hashSync(password, 10);
    const userEmail = email || getDefaultEmail(username);
    const role = 'member';
    const [newUser] = await db('users')
      .insert({ username, email: userEmail, password_hash: passwordHash, role })
      .returning(['id']);
    res.json({ message: 'User registered successfully', userId: newUser.id });
    logEvent(newUser.id || null, 'register', username, `User ${username} registered with role ${role}`);
  } catch (err) {
    console.error(err);
    if (err.message.includes('UNIQUE') || err.code === '23505')
      return res.status(400).json({ message: 'Username already exists' });
    res.status(500).json({ message: 'Error registering user' });
    logEvent(req.user.id, 'register', username, `Error: ${err.message}`, 'error');
  }
}

async function getUsers(req, res) {
  try {
    const users = await db('users')
      .select('id', 'username', 'role', 'created_at', 'last_updated');
    res.json(users);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ message: 'Error fetching users' });
  }
}

async function getProfile(req, res) {
  try {
    const user = await db('users')
      .select('id', 'username', 'role', 'email', 'created_at', 'profile_picture_url')
      .where({ id: req.user.id })
      .first();
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error('Error fetching profile:', err);
    res.status(500).json({ message: 'Error fetching profile' });
  }
}

async function updateProfile(req, res) {
  const { username, password, email } = req.body;
  const file = req.file;
  const userId = req.user.id;

  try {
    const user = await db('users').where({ id: userId }).first();
    if (!user) return res.status(404).json({ message: 'User not found' });

    const updates = {};
    if (username && username !== user.username) updates.username = username;
    if (password && password.trim()) updates.password_hash = await bcrypt.hash(password, 10);
    if (email && email !== user.email) updates.email = email;

    if (Object.keys(updates).length === 0)
      return res.status(400).json({ message: 'No changes to update' });

    await db('users').where({ id: userId }).update(updates);
    logEvent(userId, 'update_profile', username || user.username, 'Profile updated');
    res.json({ message: 'Profile updated successfully' });
  } catch (err) {
    console.error('Error updating profile:', err);
    logEvent(userId, 'update_profile', username || 'unknown', `Error: ${err.message}`, 'error');
    res.status(500).json({ message: 'Error updating profile' });
  }
}

async function deleteUser(req, res) {
  const targetUserId = Number(req.params.id);
  const adminUserId = req.user.id;

  try {
    const user = await db('users').where({ id: targetUserId }).first();
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Prevent deleting yourself
    if (user.id === adminUserId) {
      return res.status(400).json({ message: 'You cannot delete your own account' });
    }

    await db('users').where({ id: targetUserId }).del();

    logEvent(
      adminUserId,
      'delete_user',
      user.username,
      `User ${user.username} deleted`
    );

    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Error deleting user:', err);
    logEvent(
      adminUserId,
      'delete_user',
      'unknown',
      `Error: ${err.message}`,
      'error'
    );
    res.status(500).json({ message: 'Error deleting user' });
  }
}


module.exports = { 
  login, 
  register, 
  getUsers, 
  getProfile, 
  updateProfile, 
  ensureAdminUser, 
  deleteUser, 
};