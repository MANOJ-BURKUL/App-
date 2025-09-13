import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ message: "Access denied" });

  const actualToken = token.startsWith("Bearer ") ? token.slice(7) : token;

  try {
    const verified = jwt.verify(actualToken, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ message: "Invalid token" });
  }
};

export default verifyToken;
