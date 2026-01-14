const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    semester: {
        type: Number,
        required: true
    },
    academicYear: {
        type: String,
        required: true
    },
    midtermScore: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },
    finalScore: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },
    assignments: [{
        name: String,
        score: Number,
        maxScore: Number
    }],
    attendance: {
        present: {
            type: Number,
            default: 0
        },
        total: {
            type: Number,
            default: 0
        },
        percentage: {
            type: Number,
            default: 0
        }
    },
    grade: {
        type: String,
        enum: ['A', 'B', 'C', 'D', 'F', 'I', null],
        default: null
    },
    status: {
        type: String,
        enum: ['enrolled', 'completed', 'withdrawn', 'failed'],
        default: 'enrolled'
    },
    riskLevel: {
        type: String,
        enum: ['low', 'medium', 'high', null],
        default: null
    }
}, {
    timestamps: true
});

// Calculate attendance percentage before save
enrollmentSchema.pre('save', function(next) {
    if (this.attendance.total > 0) {
        this.attendance.percentage = (this.attendance.present / this.attendance.total) * 100;
    }
    next();
});

module.exports = mongoose.model('Enrollment', enrollmentSchema);