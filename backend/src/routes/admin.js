const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

// All admin routes require authentication
router.use(protect);

// Admin-specific routes
router.get('/users', authorize('admin'), adminController.getAllUsers);
router.post('/users', authorize('admin'), adminController.createUser);
router.put('/users/:userId', authorize('admin'), adminController.updateUser);
router.delete('/users/:userId', authorize('admin'), adminController.deleteUser);
router.post('/students/:studentId/assign-advisor', authorize('admin'), adminController.assignAdvisor);
router.get('/analytics', authorize('admin'), adminController.getAnalytics);
router.get('/reports', authorize('admin'), adminController.generateReports);

module.exports = router;