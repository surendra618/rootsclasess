import { authMiddleware } from "./auth.js";

const allowRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) {
    return res.status(403).json({ success: false, message: "Access denied" });
  }
  next();
};

export const requireAdmin = [authMiddleware, allowRoles("admin")];
export const requireStaff = [authMiddleware, allowRoles("admin", "instructor")];

// For routes that take a studentId: students may only act on their own account.
// Used after multer on upload routes, because it reads req.body.
export const requireSelfOrAdmin = [
  authMiddleware,
  (req, res, next) => {
    const isSelf = String(req.body?.studentId) === String(req.user._id);
    if (!isSelf && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }
    next();
  },
];
