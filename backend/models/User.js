const mongoose = require("mongoose");
const s = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  pass: { type: String, required: true }
}, { timestamps: true, versionKey: false });
module.exports = mongoose.model("users", s);
