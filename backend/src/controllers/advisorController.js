const AdvisorDepartment = require('../models/advisordepartment');
const User = require('../models/User');

const getAdvisorProfile = async (req, res) => {
  try {
    const advisorId = req.user.id;

    const advisor = await User.findById(advisorId)
      .select('firstName lastName email');

    const mapping = await AdvisorDepartment.findOne({
      advisor: advisorId,
      isActive: true
    });

    res.json({
      name: advisor.firstName + ' ' + advisor.lastName,
      email: advisor.email,
      department: mapping ? mapping.department : null
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//student count


const getAdvisorStudentCount = async (req, res) => {
  try {
    const advisorId = req.user.id;

    const count = await User.countDocuments({
      role: 'student',
      advisor: advisorId
    });

    res.json({ totalStudents: count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const getAdvisorStudents = async (req, res) => {
  try {
    const advisorId = req.user.id;

    const students = await User.find({
      role: 'student',
      advisor: advisorId
    }).select('firstName lastName email cgpa attendance');

    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports = {
  getAdvisorProfile,
  getAdvisorStudentCount,
  getAdvisorStudents
};
