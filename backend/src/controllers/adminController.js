const User = require('../models/User');
const AdvisorDepartment = require('../models/AdvisorDepartment');

// =====================
// USERS
// =====================
exports.getAllUsers = async (req, res) => {
  try {
    const { role, department } = req.query;

    const query = {};
    if (role) query.role = role;
    if (department) query.department = department;

    const users = await User.find(query).sort({ createdAt: -1 });

    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);

    // Auto-assign advisor if student
    if (user.role === 'student' && user.department) {
      const mapping = await AdvisorDepartment.findOne({
        department: user.department,
        isActive: true
      });

      if (mapping) {
        user.advisor = mapping.advisor;
        await user.save();
      }
    }

    res.status(201).json({ success: true, data: user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    Object.assign(user, req.body);
    await user.save();

    // Re-assign advisor if department changed
    if (user.role === 'student' && req.body.department) {
      const mapping = await AdvisorDepartment.findOne({
        department: user.department,
        isActive: true
      });

      user.advisor = mapping ? mapping.advisor : null;
      await user.save();
    }

    res.json({ success: true, data: user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// =====================
// ADVISOR ↔ DEPARTMENT
// =====================
exports.assignAdvisorToDepartment = async (req, res) => {
  try {
    const { advisorId, department } = req.body;

    const mapping = await AdvisorDepartment.findOneAndUpdate(
      { department },
      { advisor: advisorId, isActive: true },
      { upsert: true, new: true }
    );

    // 🔥 THIS WAS MISSING
    await User.findByIdAndUpdate(advisorId, { department });

    // Auto-assign students
    await User.updateMany(
      { role: 'student', department },
      { advisor: advisorId }
    );

    res.json({ success: true, data: mapping });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};


exports.getAdvisorDepartments = async (req, res) => {
  try {
    const mappings = await AdvisorDepartment
      .find({ isActive: true })
      .populate('advisor', 'firstName lastName email');

    res.json({ success: true, data: mappings });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// =====================
// ANALYTICS / REPORTS
// =====================
exports.getAnalytics = async (req, res) => {
  const totalUsers = await User.countDocuments();
  res.json({ success: true, data: { totalUsers } });
};

exports.generateReports = async (req, res) => {
  res.json({ success: true, message: 'Reports generated' });
};
