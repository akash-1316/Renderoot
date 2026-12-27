
import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    applicationType: {
      type: String,
      enum: ["Internship", "Course"],
      required: true,
    },

    program: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    whatsapp: {
      type: String,
      trim: true,
      default: "",
    },

    dateOfBirth: {
      type: Date,
      required: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    qualification: {
      type: String,
      required: true,
    },

    institution: {
      type: String,
      required: true,
      trim: true,
    },

    degree: {
      type: String,
      required: true,
      trim: true,
    },

    department: {
      type: String,
      required: true,
      trim: true,
    },

    currentYear: {
      type: String,
      required: true,
    },

    graduationYear: {
      type: Number,
      required: true,
      min: 2000,
      max: 2100,
    },

    skills: {
      type: String,
      default: "",
      maxlength: 3000,
    },

    experience: {
      type: String,
      default: "",
      maxlength: 3000,
    },

    reason: {
      type: String,
      required: true,
      maxlength: 3000,
    },

    portfolio: {
      type: String,
      default: "",
    },

    linkedin: {
      type: String,
      default: "",
    },

    resumeFileId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    resumeFileName: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "New",
        "Under Review",
        "Shortlisted",
        "Rejected",
        "Accepted",
      ],
      default: "New",
    },
  },
  {
    timestamps: true,
  }
);

applicationSchema.index({ createdAt: -1 });
applicationSchema.index({ email: 1 });

const Application = mongoose.model("Application", applicationSchema);

export default Application;
