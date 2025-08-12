const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.reg = async (req, res) => {
  try {
    const { name, email, pass } = req.body;
    const ex = await User.findOne({ email });
    if (ex) return res.status(400).json({ msg: "email exists" });
    const h = await bcrypt.hash(pass, 10);
    const u = await User.create({ name, email, pass: h });
    const token = jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ user: { id: u._id, name: u.name, email: u.email }, token });
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, pass } = req.body;
    const u = await User.findOne({ email });
    if (!u) return res.status(400).json({ msg: "bad cred" });
    const ok = await bcrypt.compare(pass, u.pass);
    if (!ok) return res.status(400).json({ msg: "bad cred" });
    const token = jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ user: { id: u._id, name: u.name, email: u.email }, token });
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const u = await User.findById(req.user.id).select("-pass");
    res.json(u);
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
};

exports.updateMe = async (req, res) => {
  try {
    const data = req.body;
    if (data.pass) data.pass = await bcrypt.hash(data.pass, 10);
    const u = await User.findByIdAndUpdate(req.user.id, data, { new: true }).select("-pass");
    res.json(u);
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
};
