/**
 * User Authentication Routes for AutoInvoice Pro
 * Manages Sign Up, Login, Forgot Password, Reset Password, Sessions, and Onboarding status.
 */
const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const { db } = require('../db');
const { hashPassword, verifyPassword, createSession, getUserFromRequest, requireAuth } = require('../authHelper');
const { randomUUID: uuidv4 } = require('crypto');

// POST /api/auth/signup
router.post('/signup', (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, error: 'Full name is required' });
    }
    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, error: 'Valid email address is required' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters long' });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Check if user already exists
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(cleanEmail);
    if (existing) {
      return res.status(400).json({ success: false, error: 'An account with this email already exists. Please log in.' });
    }

    const { hash, salt } = hashPassword(password);
    const userId = 'usr_' + uuidv4().slice(0, 12);

    db.prepare(`
      INSERT INTO users (id, name, email, password_hash, password_salt, onboarding_completed)
      VALUES (?, ?, ?, ?, ?, 0)
    `).run(userId, name.trim(), cleanEmail, hash, salt);

    const { token, expiresAt } = createSession(userId);

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: userId,
          name: name.trim(),
          email: cleanEmail,
          onboarding_completed: false
        },
        token,
        expiresAt
      }
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);

    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    const isValid = verifyPassword(password, user.password_hash, user.password_salt);
    if (!isValid) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    const { token, expiresAt } = createSession(user.id);

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          onboarding_completed: Boolean(user.onboarding_completed)
        },
        token,
        expiresAt
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/auth/me - get current authenticated user
router.get('/me', (req, res) => {
  const user = getUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ success: false, error: 'Not authenticated' });
  }

  // Count user companies
  const compCount = db.prepare('SELECT COUNT(*) as count FROM companies WHERE user_id = ? AND is_archived = 0').get(user.id);

  res.json({
    success: true,
    data: {
      user: {
        ...user,
        company_count: compCount ? compCount.count : 0
      }
    }
  });
});

// POST /api/auth/forgot-password
router.post('/forgot-password', (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: 'Email is required' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = db.prepare('SELECT id, name FROM users WHERE email = ?').get(cleanEmail);

    if (!user) {
      // Don't leak user existence for security
      return res.json({ success: true, message: 'If that email exists in our system, password reset instructions have been prepared.' });
    }

    const resetToken = 'rst_' + crypto.randomBytes(24).toString('hex');
    const expires = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1 hour

    db.prepare(`
      UPDATE users 
      SET reset_token = ?, reset_token_expires = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(resetToken, expires, user.id);

    res.json({
      success: true,
      message: 'Password reset link prepared successfully.',
      reset_token: resetToken
    });
  } catch (err) {
    console.error('Forgot password error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/auth/reset-password
router.post('/reset-password', (req, res) => {
  try {
    const { token, new_password } = req.body;
    if (!token || !new_password || new_password.length < 6) {
      return res.status(400).json({ success: false, error: 'Valid reset token and new password (min 6 chars) required' });
    }

    const user = db.prepare(`
      SELECT id FROM users 
      WHERE reset_token = ? AND reset_token_expires > datetime('now')
    `).get(token);

    if (!user) {
      return res.status(400).json({ success: false, error: 'Reset token is invalid or has expired' });
    }

    const { hash, salt } = hashPassword(new_password);

    db.prepare(`
      UPDATE users 
      SET password_hash = ?, password_salt = ?, reset_token = '', reset_token_expires = '', updated_at = datetime('now')
      WHERE id = ?
    `).run(hash, salt, user.id);

    // Invalidate existing sessions
    db.prepare('DELETE FROM user_sessions WHERE user_id = ?').run(user.id);

    res.json({ success: true, message: 'Password updated successfully. You can now log in.' });
  } catch (err) {
    console.error('Reset password error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/auth/complete-onboarding
router.post('/complete-onboarding', (req, res) => {
  const user = getUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ success: false, error: 'Authentication required' });
  }

  db.prepare(`UPDATE users SET onboarding_completed = 1, updated_at = datetime('now') WHERE id = ?`).run(user.id);
  res.json({ success: true, message: 'Onboarding completed' });
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim();
    db.prepare('DELETE FROM user_sessions WHERE token = ?').run(token);
  }
  res.json({ success: true, message: 'Logged out successfully' });
});

module.exports = router;
