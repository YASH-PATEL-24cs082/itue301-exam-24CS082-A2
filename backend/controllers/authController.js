const Member = require('../models/Member');
const jwt = require('jsonwebtoken');

// POST /api/v1/auth/login
const login = async (req, res, next) => {
  try {
    const { email, name } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an email to login.'
      });
    }

    // Find or create member for easy login/testing
    let member = await Member.findOne({ email: email.toLowerCase() });

    if (!member) {
      member = await Member.create({
        name: name || email.split('@')[0],
        email: email.toLowerCase(),
        membershipType: 'basic'
      });
    }

    const payload = {
      id: member._id,
      name: member.name,
      email: member.email,
      membershipType: member.membershipType,
      role: 'Member'
    };

    const secret = process.env.JWT_SECRET || 'fitzone_secret_key_2026_exam';
    const token = jwt.sign(payload, secret, { expiresIn: '1d' });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      member: payload
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { login };
