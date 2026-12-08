
const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    console.log("Cookie header:", req.headers.cookie);
console.log("Parsed cookies:", req.cookies);
console.log("JWT secret exists:", !!process.env.USER_TOKEN_KEY);
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized: Token not found"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.USER_TOKEN_KEY
    );

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

module.exports = verifyToken;
