/**
 * Authentication and Account Isolation Helpers for AutoInvoice Pro
 */
const crypto = require('crypto');
const { db } = require('./db');
const { randomUUID: uuidv4 } = require('crypto');

// Hash password with salt
function hashPassword(password, salt) {
  if (!salt) {
    salt = crypto.randomBytes(16).toString('hex');
  }
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return { hash, salt };
}

// Verify password
function verifyPassword(password, hash, salt) {
  const result = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return result === hash;
}

// Create persistent session
function createSession(userId) {
  const token = 'sess_' + crypto.randomBytes(32).toString('hex');
  const id = 'sess_id_' + uuidv4().slice(0, 12);
  // Session valid for 30 days
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

  db.prepare(`
    INSERT INTO user_sessions (id, user_id, token, expires_at)
    VALUES (?, ?, ?, ?)
  `).run(id, userId, token, expiresAt);

  return { token, expiresAt };
}

// Extract user from request
function getUserFromRequest(req) {
  const authHeader = req.headers.authorization;
  let token = null;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7).trim();
  } else if (req.query && req.query.auth_token) {
    token = req.query.auth_token;
  }

  if (!token) return null;

  try {
    const session = db.prepare(`
      SELECT s.*, u.id as user_id, u.name, u.email, u.onboarding_completed
      FROM user_sessions s
      JOIN users u ON s.user_id = u.id
      WHERE s.token = ? AND s.expires_at > datetime('now')
    `).get(token);

    if (session) {
      return {
        id: session.user_id,
        name: session.name,
        email: session.email,
        onboarding_completed: Boolean(session.onboarding_completed)
      };
    }
  } catch (err) {
    console.error('Error validating session:', err);
  }

  return null;
}

// Optional Auth middleware - attaches req.user if authenticated, otherwise defaults to owner/demo
function optionalAuth(req, res, next) {
  const user = getUserFromRequest(req);
  if (user) {
    req.user = user;
  } else {
    // If not authenticated, check if we should fall back to default owner for MCP or direct API
    const defaultUser = db.prepare('SELECT id, name, email FROM users WHERE id = ?').get('usr_saad_default');
    if (defaultUser) {
      req.user = defaultUser;
      req.isDemoUser = true;
    }
  }
  next();
}

// Strict Auth middleware - rejects if not authenticated
function requireAuth(req, res, next) {
  const user = getUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ success: false, error: 'Authentication required. Please log in.' });
  }
  req.user = user;
  next();
}

module.exports = {
  hashPassword,
  verifyPassword,
  createSession,
  getUserFromRequest,
  optionalAuth,
  requireAuth
};
