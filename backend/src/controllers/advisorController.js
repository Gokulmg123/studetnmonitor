const User = require('../models/User');
const Enrollment = require('../models/Enrollment');
const AcademicRecord = require('../models/AcademicRecord');
const AdvisorInteraction = require('../models/AdvisorInteraction');

exports.getAssignedStudents = async (req, res) => {
    try {
        const students = await User.find({ advisor: req.user.id, role: 'student' });
        
        // Get academic records for all students
        const studentsWithRecords = await Promise.all(
            students.map(async (student) => {
                const record = await AcademicRecord.findOne({ student: student._id });
                return {
                    ...student.toObject(),
                    academicRecord: record
                };
            })
        );
        
        res.json({
            success: true,
            data: studentsWithRecords
        });
    } catch (error) {
        console.error('Get assigned students error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

exports.getStudentDetails = async (req, res) => {
    try {
        const student = await User.findById(req.params.studentId);
        
        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }
        
        const [enrollments, academicRecord, interactions] = await Promise.all([
            Enrollment.find({ student: student._id }).populate('course'),
            AcademicRecord.findOne({ student: student._id }),
            AdvisorInteraction.find({ student: student._id }).sort({ meetingDate: -1 })
        ]);
        
        res.json({
            success: true,
            data: {
                student,
                enrollments,
                academicRecord,
                interactions
            }
        });
    } catch (error) {
        console.error('Get student details error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

exports.getStudentProgress = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.params.studentId })
            .populate('course')
            .sort({ semester: 1 });
        
        // Calculate progress metrics
        const progress = enrollments.map(enrollment => ({
            semester: enrollment.semester,
            courseCode: enrollment.course.courseCode,
            grade: enrollment.grade,
            attendance: enrollment.attendance.percentage,
            status: enrollment.status
        }));
        
        res.json({
            success: true,
            data: progress
        });
    } catch (error) {
        console.error('Get student progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

exports.addInteraction = async (req, res) => {
    try {
        const interaction = await AdvisorInteraction.create({
            student: req.params.studentId,
            advisor: req.user.id,
            ...req.body
        });
        
        res.status(201).json({
            success: true,
            data: interaction
        });
    } catch (error) {
        console.error('Add interaction error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

exports.getInteractions = async (req, res) => {
    try {
        const interactions = await AdvisorInteraction.find({ 
            student: req.params.studentId 
        }).sort({ meetingDate: -1 });
        
        res.json({
            success: true,
            data: interactions
        });
    } catch (error) {
        console.error('Get interactions error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

exports.getRiskStudents = async (req, res) => {
    try {
        const students = await User.find({ advisor: req.user.id, role: 'student' });
        
        // Get students with risk indicators
        const riskStudents = await Promise.all(
            students.map(async (student) => {
                const record = await AcademicRecord.findOne({ 
                    student: student._id,
                    $or: [
                        { 'riskIndicators.lowGPA': true },
                        { 'riskIndicators.decliningPerformance': true },
                        { 'riskIndicators.poorAttendance': true }
                    ]
                });
                
                if (record) {
                    return {
                        ...student.toObject(),
                        riskLevel: record.overallRiskLevel,
                        riskIndicators: record.riskIndicators
                    };
                }
                return null;
            })
        );
        
        res.json({
            success: true,
            data: riskStudents.filter(student => student !== null)
        });
    } catch (error) {
        console.error('Get risk students error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

exports.getMyStudents = async (req, res) => {
  const students = await User.find({
    role: 'student',
    advisor: req.user._id
  }).select('-password');

  res.json({ success: true, data: students });
};
