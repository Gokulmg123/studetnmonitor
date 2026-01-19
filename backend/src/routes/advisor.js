// routes/advisor.js
const express = require('express');
const router = express.Router();

const { protect, authorize } = require('../middleware/auth');
const { getAdvisorProfile,getAdvisorStudentCount,getAdvisorStudents } = require('../controllers/advisorController');

// middleware
router.use(protect);
router.use(authorize('advisor'));

// routes
router.get('/profile', getAdvisorProfile);
router.get('/students/count', getAdvisorStudentCount);
router.get('/students', getAdvisorStudents);

module.exports = router;
