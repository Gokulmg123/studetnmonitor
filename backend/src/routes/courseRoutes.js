const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const courseController = require('../controllers/courseController');

// Admin only
router.use(protect);
router.use(authorize('admin'));

// Create course
router.post('/', courseController.createCourse);

// Get all courses
router.get('/', courseController.getAllCourses);

// Get courses by department
router.get('/department/:department', courseController.getCoursesByDepartment);

// Update course
router.put('/:id', courseController.updateCourse);

// Delete course
router.delete('/:id', courseController.deleteCourse);

module.exports = router;
