import cloudinary from "../../config/cloudinary.js";
import User from "./student.model.js";
import { EmailOtp } from "./emailOtp.model.js";
import { Result } from "./Result/result.model.js";
import { Progress } from "./progress/progress.model.js";
import Scholarship from "./Scholrship/scholarship.model.js";
import { EnrollStudent } from "./enrollStudent/enrollStudent.model.js";
import { EnrollTest } from "./enrollStudent/enrollTest.model.js";
import Enrollment from "../Admin/enrollment/enrollment.model.js";
import { Attendance } from "../Admin/Attendance/attendance.model.js";

// "https://res.cloudinary.com/<cloud>/image/upload/v123/folder/name.jpg" -> "folder/name"
const cloudinaryPublicId = (url) =>
  /res\.cloudinary\.com\/[^/]+\/image\/upload\/(?:v\d+\/)?(.+)\.\w+$/.exec(url || "")?.[1];

/**
 * Permanently deletes the signed-in student.
 *
 * The student always comes from the login token, never from the request body.
 * Records of completed payments are kept for accounting; they hold no name,
 * email or phone, only an ID that no longer matches an account.
 */
export const deleteAccount = async (req, res) => {
  try {
    const { _id, role, email, profileImage } = req.user;

    if (role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Only student accounts can be deleted here",
      });
    }

    const isPaid = { amount: { $gt: 0 }, status: "success" };
    await Promise.all([
      Result.deleteMany({ studentId: _id }),
      Progress.deleteMany({ studentId: _id }),
      Scholarship.deleteMany({ studentId: _id }),
      Attendance.deleteMany({ studentId: _id }),
      EmailOtp.deleteMany({ email }),
      EnrollStudent.deleteMany({ student: _id, $nor: [isPaid] }),
      EnrollTest.deleteMany({ student: _id, $nor: [isPaid] }),
      Enrollment.deleteMany({ student: _id, $nor: [isPaid] }),
    ]);

    const imageId = cloudinaryPublicId(profileImage);
    if (imageId) {
      try {
        await cloudinary.uploader.destroy(imageId);
      } catch (error) {
        console.error("Profile image was not deleted:", imageId, error.message);
      }
    }

    // Last, so that a failure above leaves an account that can be deleted again.
    await User.deleteOne({ _id });

    return res.status(200).json({ success: true, message: "Account deleted" });
  } catch (error) {
    console.error("Error in deleteAccount:", error);
    return res.status(500).json({
      success: false,
      message: "Could not delete the account. Please try again.",
    });
  }
};
