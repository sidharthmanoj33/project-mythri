const jwt = require("jsonwebtoken");
const User = require("../Models/userModel"); // Import the User model

const jwtMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Decode the token
    const decoded = jwt.verify(token, process.env.JWT_PASSWORD);
    
    // Fetch the user from the database using the userId from the token
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Attach user information to the request object
    req.user = {
      userId: decoded.userId,
      firstName: user.firstName,  // Add firstName to the user object
      isAdmin: decoded.isAdmin || false // Ensure isAdmin is always set
    };

    console.log("Decoded Token:", req.user);
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized: Invalid token.", error: error.message });
  }
};

module.exports = jwtMiddleware;
