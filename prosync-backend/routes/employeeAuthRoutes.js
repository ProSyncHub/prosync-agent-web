const express = require("express");
const Employee = require("../models/Employee");

const router = express.Router();

router.post("/check-email", async (req, res) => {
  try {
    const { email } = req.body;

    const employee = await Employee.findOne({
      email: String(email || "").toLowerCase().trim(),
    });

    if (!employee) {
      return res.status(403).json({
        allowed: false,
        message: "This email is not approved by admin.",
      });
    }

    if (!employee.isActive) {
      return res.status(403).json({
        allowed: false,
        message: "This employee account is disabled.",
      });
    }

    res.json({
      allowed: true,
      message: "Employee verified.",
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        deviceId: employee.deviceId,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Employee verification failed.",
      error: error.message,
    });
  }
});

router.post("/bind-device", async (req, res) => {
  try {
    const { email, deviceId } = req.body;

    if (!email || !deviceId) {
      return res.status(400).json({
        message: "Email and deviceId are required.",
      });
    }

    const employee = await Employee.findOne({
      email: String(email).toLowerCase().trim(),
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found.",
      });
    }

    if (!employee.isActive) {
      return res.status(403).json({
        message: "Employee account is disabled.",
      });
    }

    employee.deviceId = deviceId;
    await employee.save();

    res.json({
      message: "Device bound successfully.",
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        deviceId: employee.deviceId,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Device binding failed.",
      error: error.message,
    });
  }
});

module.exports = router;