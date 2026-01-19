const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

// All admin routes require authentication + admin role
router.use(protect);
router.use(authorize('admin'));

// =====================
// User Management
// =====================
router.get('/users', adminController.getAllUsers);
router.post('/users', adminController.createUser);
router.put('/users/:userId', adminController.updateUser);
router.delete('/users/:userId', adminController.deleteUser);

// =====================
// Advisor ↔ Department
// =====================
router.post('/advisor-department', adminController.assignAdvisorToDepartment);
router.get('/advisor-department', adminController.getAdvisorDepartments);

// =====================
// Analytics & Reports
// =====================
router.get('/analytics', adminController.getAnalytics);
router.get('/reports', adminController.generateReports);



module.exports = router;
