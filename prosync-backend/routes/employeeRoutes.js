const express = require("express");
const Employee = require("../models/Employee");
const requireAdminAuth = require("../middleware/requireAdminAuth");

const router = express.Router();

router.use(requireAdminAuth);

router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Employee email is required." });
    }

    const employee = await Employee.create({
      name: name || "",
      email,
    });

    res.status(201).json({
      message: "Employee added successfully.",
      employee,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Employee email already exists." });
    }

    res.status(500).json({
      message: "Failed to add employee.",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });

    res.json({ employees });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch employees.",
      error: error.message,
    });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const { isActive } = req.body;

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found." });
    }

    res.json({
      message: "Employee status updated.",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update employee.",
      error: error.message,
    });
  }
});

module.exports = router;