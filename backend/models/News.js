const mongoose = require("mongoose");
const s = new mongoose.Schema({
  title: { type: String },
  short_des: { type: String },
  des: { type: String },
  img: { type: String },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "users" }
}, { timestamps: true, versionKey: false });
module.exports = mongoose.model("news", s);
