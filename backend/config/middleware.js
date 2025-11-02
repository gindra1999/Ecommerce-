const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Invalid token" });

  jwt.verify(token, process.env.jwtSecret, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Token not valid" });
    req.user = decoded; // { id: userId }
    next();
  });
}

module.exports = verifyToken;
