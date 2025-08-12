const jwt = require("jsonwebtoken");
module.exports = (req, res, next) => {
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ msg: "no auth" });
  const token = h.split(" ")[1];
  try {
    const u = jwt.verify(token, process.env.JWT_SECRET);
    req.user = u;
    next();
  } catch (e) {
    res.status(401).json({ msg: "bad token" });
  }
}