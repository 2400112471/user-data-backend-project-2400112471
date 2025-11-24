const express = require("express");
const router = express.Router();
const User = require("../models/User");

// CREATE User
router.post("/", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ ALL Users
router.get("/", async (req, res) => {
  const users = await User.find();
  res.status(200).json(users);
});

// READ ONE User by ID
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user)
      return res.status(404).json({ message: "Không tìm thấy user" });

    res.status(200).json(user);
  } catch (err) {
    res.status(404).json({ message: "ID không hợp lệ" });
  }
});

// UPDATE User
router.put("/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedUser)
      return res.status(404).json({ message: "Không tìm thấy user" });

    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE User
router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser)
      return res.status(404).json({ message: "Không tìm thấy user" });

    res.status(204).send();
  } catch {
    res.status(404).json({ message: "ID không hợp lệ" });
  }
});

module.exports = router;
