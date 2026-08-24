const express = require('express');
const router = express.Router();
const { getTrainers } = require('../controllers/trainerController');

// GET /api/v1/trainers (Public)
router.get('/', getTrainers);

module.exports = router;
