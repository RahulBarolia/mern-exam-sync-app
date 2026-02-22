import User from "../models/user.model.js";
import xlsx from "xlsx";
import fs from "fs";
import path from "path";
import ExamSheetUpload from "../models/exam.sheet.upload.model.js";
import ExamScheduler from "../models/exam.scheduler.model.js";
import { parseExamDates } from "../utils/examDateParse.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 });
    return res.status(200).json({ users });
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteUser = async (req, res) => {
  const userId = req.params.id;

  try {
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    await user.deleteOne();

    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateUserRole = async (req, res) => {
  const userId = req.params.id;
  const { newRole } = req.body;

  try {
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    user.role = newRole;

    await user.save();

    return res
      .status(200)
      .json({ message: `User role successfully updated to ${newRole}` });
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const uploadExamSheet = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
    const sheetName = workbook.SheetNames[0];
    const rawData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    if (rawData.length === 0) {
      return res.status(400).json({
        message: "Uploaded file is empty",
      });
    }

    const requiredColumns = [
      "S No.",
      "Examination Body",
      "Exam Date",
      "Total Candidates",
      "Sale Order",
      "No. of Shifts",
      "Person Responsible",
    ];

    const isValidFormat = requiredColumns.every((col) => col in rawData[0]);

    if (!isValidFormat) {
      return res.status(400).json({
        message: "Invalid file format. Please upload valid exam sheet.",
      });
    }

    const uploadToCloudinary = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: "raw",
            folder: "exam-sheets",
            public_id: Date.now() + "-" + req.file.originalname,
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          },
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

    const cloudResult = await uploadToCloudinary();

    const fileUrl = cloudResult.secure_url;

    const formattedData = rawData.map((row) => ({
      uploadedBy: req.user._id,
      uploadSheetName: cloudResult.public_id,
      fileName: req.file.originalname,
      fileUrl: fileUrl,
      sNo: row["S No."]?.toString() || "",
      examinationBody: row["Examination Body"] || "",
      examDate: row["Exam Date"] || "",
      totalCandidates: row["Total Candidates"]?.toString() || "",
      saleOrder: row["Sale Order"]?.toString() || "",
      noOfShifts: row["No. of Shifts"]?.toString() || "",
      personResponsible: row["Person Responsible"] || "",
    }));

    await ExamScheduler.insertMany(formattedData);

    await ExamSheetUpload.create({
      fileName: req.file.originalname,
      storedName: cloudResult.public_id,
      fileUrl: fileUrl,
      uploadedBy: req.user._id,
    });

    return res.status(200).json({
      message: "File uploaded successfully",
      fileName: req.file.originalname,
      fileUrl,
    });
  } catch (error) {
    console.error("Upload Error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const getAllUploadedExcels = async (req, res) => {
  try {
    const files = await ExamSheetUpload.find()
      .populate("uploadedBy", "username")
      .sort({ createdAt: -1 });

    const formattedFiles = files.map((file) => ({
      id: file._id,
      name: file.fileName,
      storedName: file.storedName,
      url: file.fileUrl,
      uploadedBy: file.uploadedBy?.username || "Unknown",
      uploadedAt: file.createdAt.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      createdAt: file.createdAt,
    }));

    res.status(200).json({ files: formattedFiles });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const viewExcelFile = async (req, res) => {
  const { fileName } = req.body;
  try {
    const data = await ExamScheduler.find({
      uploadSheetName: fileName,
    });
    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error reading file" });
  }
};

export const sanitizeExcelData = async (req, res) => {
  try {
    const rows = await ExamScheduler.find({
      uploadSheetName: req.body.fileName,
    });

    const filterData = rows.map((data) => ({
      examinationBody: data.examinationBody,
      examDate: parseExamDates(data.examDate),
      totalCandidates: data.totalCandidates,
      saleOrder: data.saleOrder,
      noOfShifts: data.noOfShifts,
      personResponsible: data.personResponsible,
    }));

    res.json(filterData);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error reading file" });
  }
};

export const deleteExamSheet = async (req, res) => {
  try {
    const { id } = req.params;

    const file = await ExamSheetUpload.findById(id);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    if (file.storedName) {
      await cloudinary.uploader.destroy(file.storedName, {
        resource_type: "raw",
      });
    }

    await ExamScheduler.deleteMany({
      uploadSheetName: file.storedName,
    });

    await file.deleteOne();

    res.json({ message: "File deleted successfully" });
  } catch (error) {
    console.log("Delete Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getTotalUsers = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    return res.status(200).json({ totalUsers });
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getTotalNormalUsers = async (req, res) => {
  try {
    const totalNormalUsers = await User.countDocuments({ role: "user" });
    return res.status(200).json({ totalNormalUsers });
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getTotalAdmins = async (req, res) => {
  try {
    const totalAdmins = await User.countDocuments({ role: "admin" });
    return res.status(200).json({ totalAdmins });
  } catch (error) {
    console.log("Error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
