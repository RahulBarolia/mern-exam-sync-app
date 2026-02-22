import mongoose from "mongoose";

const examSchedulerSchema = new mongoose.Schema(
  {
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    uploadSheetName: {
      required: true,
      type: String,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    sNo: {
      type: String,
      required: true,
    },
    examinationBody: {
      type: String,
      required: true,
    },
    examDate: {
      type: String,
      required: true,
    },
    totalCandidates: {
      type: String,
      required: true,
    },
    saleOrder: {
      type: String,
      required: true,
    },
    noOfShifts: {
      type: String,
      required: true,
    },
    personResponsible: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const ExamScheduler = mongoose.model("ExamScheduler", examSchedulerSchema);

export default ExamScheduler;
