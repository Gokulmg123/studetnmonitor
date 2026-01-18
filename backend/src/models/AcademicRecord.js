const mongoose = require('mongoose');

const academicRecordSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    semesters: [{
        semester: Number,
        gpa: {
            type: Number,
            min: 0,
            max: 10.0
        },
        creditsAttempted: Number,
        creditsEarned: Number,
        courses: [{
            course: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Course'
            },
            grade: String,
            credits: Number
        }]
    }],
    cgpa: {
        type: Number,
        default: 0,
        min: 0,
        max: 10.0
    },
    totalCreditsAttempted: {
        type: Number,
        default: 0
    },
    totalCreditsEarned: {
        type: Number,
        default: 0
    },
    riskIndicators: {
        lowGPA: {
            type: Boolean,
            default: false
        },
        decliningPerformance: {
            type: Boolean,
            default: false
        },
        poorAttendance: {
            type: Boolean,
            default: false
        },
        multipleFailures: {
            type: Boolean,
            default: false
        }
    },
    overallRiskLevel: {
        type: String,
        enum: ['low', 'medium', 'high', 'none'],
        default: 'none'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('AcademicRecord', academicRecordSchema);