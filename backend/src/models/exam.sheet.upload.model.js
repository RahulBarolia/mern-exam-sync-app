import mongoose from "mongoose";

const examSheetUploadSchema = new mongoose.Schema(
  {
    fileName: {
      type: String,
      required: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    storedName: {
      type: String,
      required: true,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

const ExamSheetUpload = mongoose.model(
  "ExamSheetUpload",
  examSheetUploadSchema,
);

export default ExamSheetUpload;
