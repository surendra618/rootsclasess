import { Router } from "express";
import upload from "../../utils/upload.js";
import { EditProfileDetails, getScholarshipTestforStudent, Getuser, handleLogin, handleStdProfile, Registeruser, resetPassword, sendOTPEmail, verifyOTP, googleAuth, getNotifications } from "./student.controller.js";
import { authMiddleware } from "../../middleware/auth.js";
import { requireSelfOrAdmin } from "../../middleware/requireRole.js";
import { deleteAccount } from "./deleteAccount.controller.js";

const studentRouter = Router();

studentRouter.get("/notifications", getNotifications);
studentRouter.post("/register", Registeruser);
studentRouter.post("/login", handleLogin);
studentRouter.post("/google-auth", googleAuth);
studentRouter.post("/std-profile-img", upload.single("image"), requireSelfOrAdmin, handleStdProfile);
studentRouter.post("/edit-profile-details", requireSelfOrAdmin, EditProfileDetails);
studentRouter.post("/get-student", requireSelfOrAdmin, Getuser);
studentRouter.delete("/delete-account", authMiddleware, deleteAccount);

studentRouter.post("/send-otp", sendOTPEmail);
studentRouter.post("/verify-otp", verifyOTP);

studentRouter.get("/test-email", async (req, res) => {
  const { sendOTP } = await import("../../config/emailServices.js");
  const email = req.query.email || "rootsclasses1313@gmail.com";
  try {
    const hasUser = !!process.env.EMAIL_USER;
    const hasPass = !!process.env.EMAIL_PASS;
    const result = await sendOTP(email, "999888");
    return res.json({
      success: result,
      envConfigured: { hasUser, hasPass, user: process.env.EMAIL_USER },
      message: result ? "Test email sent successfully!" : "Failed to send test email. Check server logs."
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

import { enrollCourse } from "./enrollStudent/enrollStudent.controller.js";

studentRouter.post("/reset-password", resetPassword);
studentRouter.post("/get-testfor-student", authMiddleware, getScholarshipTestforStudent);
studentRouter.post("/enroll-course", enrollCourse);

export default studentRouter;