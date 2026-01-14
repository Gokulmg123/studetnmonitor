const User = require('../models/User');
const Enrollment = require('../models/Enrollment');
const AcademicRecord = require('../models/AcademicRecord');

exports.getProfile = async (req, res) => {
    try {
        const student = await User.findById(req.params.studentId);
        
        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }
        
        const academicRecord = await AcademicRecord.findOne({ student: student._id });
        
        res.json({
            success: true,
            data: {
                ...student.toObject(),
                academicRecord
            }
        });
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const student = await User.findByIdAndUpdate(
            req.params.studentId,
            req.body,
            { new: true, runValidators: true }
        );
        
        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }
        
        res.json({
            success: true,
            data: student
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

exports.getEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.params.studentId })
            .populate('course')
            .sort({ semester: -1 });
        
        res.json({
            success: true,
            data: enrollments
        });
    } catch (error) {
        console.error('Get enrollments error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

exports.getAcademicRecord = async (req, res) => {
    try {
        const academicRecord = await AcademicRecord.findOne({ student: req.params.studentId });
        
        res.json({
            success: true,
            data: academicRecord
        });
    } catch (error) {
        console.error('Get academic record error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

exports.getPerformance = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.params.studentId })
            .populate('course');
        
        // Calculate performance metrics
        const performance = {
            gpa: 3.5, // Mock data - implement actual calculation
            attendance: 85, // Mock data
            completedCourses: enrollments.filter(e => e.status === 'completed').length,
            inProgressCourses: enrollments.filter(e => e.status === 'enrolled').length,
            riskLevel: 'low' // Mock data
        };
        
        res.json({
            success: true,
            data: performance
        });
    } catch (error) {
        console.error('Get performance error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};