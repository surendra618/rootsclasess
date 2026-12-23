import { Router } from "express";
import { AdminLogin, getAllStudent, toggleBanStudent, changeAdminPassword } from "./admin.controller.js";
import errorHandler from "../../middleware/error.js";
import { requireAdmin, requireStaff } from "../../middleware/requireRole.js";

const adminRouter = Router()
adminRouter.post("/admin-login",AdminLogin)
adminRouter.post("/getall_student",requireStaff,getAllStudent)
adminRouter.post("/toggle-ban-student", requireAdmin, toggleBanStudent)
adminRouter.post("/change-password", requireStaff, changeAdminPassword)
adminRouter.use(errorHandler)

export default adminRouter