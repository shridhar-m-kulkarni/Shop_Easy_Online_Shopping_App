
const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    console.log("Cookies received:", req.cookies);
    console.log("Cookie header:", req.headers.cookie);
    console.log("JWT secret exists:", !!process.env.USER_TOKEN_KEY);

    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "Token not found"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.USER_TOKEN_KEY
    );

    console.log("JWT verified successfully");

    req.user = decoded;
    next();

  } catch (error) {
    console.error("JWT verification error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

module.exports = verifyToken;
