const mongoose = require('mongoose');

const advisorInteractionSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    advisor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    meetingDate: {
        type: Date,
        required: true
    },
    type: {
        type: String,
        enum: ['scheduled', 'walk-in', 'emergency'],
        default: 'scheduled'
    },
    notes: {
        type: String,
        required: true
    },
    actionItems: [{
        description: String,
        assignedTo: String,
        dueDate: Date,
        status: {
            type: String,
            enum: ['pending', 'in-progress', 'completed'],
            default: 'pending'
        }
    }],
    followUpDate: Date,
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('AdvisorInteraction', advisorInteractionSchema);