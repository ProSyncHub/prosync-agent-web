const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

async function requireAdminAuth(req, res, next) {
  try {
    const token = req.cookies?.[process.env.COOKIE_NAME];

    if (!token) {
      return res.status(401).json({ message: "Unauthorized. Please login." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const admin = await Admin.findById(decoded.adminId).select("-passwordHash");

    if (!admin || !admin.isActive) {
      return res.status(401).json({ message: "Unauthorized admin." });
    }

    req.admin = admin;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired session." });
  }
}

module.exports = requireAdminAuth;