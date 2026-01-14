const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const advisorController = require('../controllers/advisorController');

// Apply auth middleware to all routes
router.use(protect);

// Get assigned students
router.get('/students', authorize('advisor', 'admin'), advisorController.getAssignedStudents);

// Get student details
router.get('/students/:studentId', authorize('advisor', 'admin'), advisorController.getStudentDetails);

// Get student progress
router.get('/students/:studentId/progress', authorize('advisor', 'admin'), advisorController.getStudentProgress);

// Add interaction
router.post('/students/:studentId/interactions', authorize('advisor', 'admin'), advisorController.addInteraction);

// Get interactions
router.get('/students/:studentId/interactions', authorize('advisor', 'admin'), advisorController.getInteractions);

// Get risk students
router.get('/risk-students', authorize('advisor', 'admin'), advisorController.getRiskStudents);

module.exports = router;