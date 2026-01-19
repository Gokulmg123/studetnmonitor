const mongoose = require('mongoose');

const advisorDepartmentSchema = new mongoose.Schema(
  {
    advisor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    department: {
      type: String,
      enum: ['CS', 'AI', 'ML'],
      required: true,
      unique: true
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.AdvisorDepartment ||
  mongoose.model('AdvisorDepartment', advisorDepartmentSchema);
