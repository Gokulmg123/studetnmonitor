const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const studentController = require('../controllers/studentController');

// All student routes require authentication
router.use(protect);

// Student-specific routes
router.get('/profile/:studentId', authorize('student', 'advisor', 'admin'), studentController.getProfile);
router.put('/profile/:studentId', authorize('student'), studentController.updateProfile);
router.get('/:studentId/enrollments', authorize('student', 'advisor', 'admin'), studentController.getEnrollments);
router.get('/:studentId/academic-record', authorize('student', 'advisor', 'admin'), studentController.getAcademicRecord);
router.get('/:studentId/performance', authorize('student', 'advisor', 'admin'), studentController.getPerformance);

module.exports = router;