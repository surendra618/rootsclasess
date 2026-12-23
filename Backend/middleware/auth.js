import jwt from "jsonwebtoken";
import User from "../modules/Student/student.model.js";

export const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ success: false, message: "No token provided" });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }

  try {
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }
    if (user.isBanned) {
      return res.status(403).json({ success: false, isBanned: true, message: "This account has been banned" });
    }
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};
