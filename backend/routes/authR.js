const express = require("express");
const r = express.Router();
const ctl = require("../controllers/authCtl");
const auth = require("../middle/authMw");
r.post("/register", ctl.reg);
r.post("/login", ctl.login);
r.get("/me", auth, ctl.getMe);
r.put("/me", auth, ctl.updateMe);
module.exports = r;
