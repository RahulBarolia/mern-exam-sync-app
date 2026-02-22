import express from "express";
import {
  deleteExamSheet,
  deleteUser,
  getAllUploadedExcels,
  getAllUsers,
  getTotalAdmins,
  getTotalNormalUsers,
  getTotalUsers,
  sanitizeExcelData,
  updateUserRole,
  uploadExamSheet,
  viewExcelFile,
} from "../controllers/admin.controller.js";
import { adminOnly, authMiddleware } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/multer.middleware.js";

const router = express.Router();

router.get("/users", authMiddleware, adminOnly, getAllUsers);
router.delete("/user/:id", authMiddleware, adminOnly, deleteUser);
router.put("/update-role/:id", authMiddleware, adminOnly, updateUserRole);

router.post(
  "/upload-exam-sheet",
  authMiddleware,
  adminOnly,
  upload.single("examSheet"),
  uploadExamSheet,
);

router.get("/exam-sheets", authMiddleware, adminOnly, getAllUploadedExcels);

router.post("/view-excel", authMiddleware, adminOnly, viewExcelFile);

router.post("/sanitize-excel", authMiddleware, adminOnly, sanitizeExcelData);

router.delete(
  "/delete-exam-sheet/:id",
  authMiddleware,
  adminOnly,
  deleteExamSheet,
);

// router.get("/dashboard/total-users", authMiddleware, adminOnly, getTotalUsers);
// router.get(
//   "/dashboard/total-normal-users",
//   authMiddleware,
//   adminOnly,
//   getTotalNormalUsers,
// );

// router.get(
//   "/dashboard/total-admins",
//   authMiddleware,
//   adminOnly,
//   getTotalAdmins,
// );

// router.get(
//   "/dashboard/exam-sheets/total",
//   authMiddleware,
//   adminOnly,
//   getTotalExamSheets,
// );

export default router;
