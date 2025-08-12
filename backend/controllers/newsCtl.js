const News = require("../models/News");

exports.create = async (req, res) => {
  try {
    const b = req.body;
    b.authorId = req.user.id;
    const n = await News.create(b);
    res.status(201).json(n);
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    let q = {};
    if (req.query.authorId) q.authorId = req.query.authorId;
    const arr = await News.find(q).sort({ createdAt: -1 });
    res.json(arr);
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
};

exports.getTop = async (req, res) => {
  try {
    const arr = await News.find().sort({ createdAt: -1 }).limit(6);
    res.json(arr);
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const n = await News.findById(req.params.id);
    if (!n) return res.status(404).json({ msg: "not found" });
    res.json(n);
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
};

exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const n = await News.findById(id);
    if (!n) return res.status(404).json({ msg: "not found" });
    if (n.authorId.toString() !== req.user.id) return res.status(403).json({ msg: "no auth" });
    const up = await News.findByIdAndUpdate(id, req.body, { new: true });
    res.json(up);
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
};

exports.del = async (req, res) => {
  try {
    const id = req.params.id;
    const n = await News.findById(id);
    if (!n) return res.status(404).json({ msg: "not found" });
    if (n.authorId.toString() !== req.user.id) return res.status(403).json({ msg: "no auth" });
    await News.findByIdAndDelete(id);
    res.json({ msg: "deleted" });
  } catch (e) {
    res.status(500).json({ msg: e.message });
  }
};
