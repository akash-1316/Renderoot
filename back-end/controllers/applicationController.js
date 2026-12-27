
import mongoose from "mongoose";
import { GridFSBucket, ObjectId } from "mongodb";

import Application from "../models/Application.js";

const ALLOWED_PROGRAMS = {
  Internship: [
    "Editing and Designing",
    "Content Creation",
    "Cinematography & Photography",
  ],

  Course: [
    "Editing and Designing",
    "Content Creation",
    "Cinematography & Photography",
    "Digital Marketing",
    "Film Production",
    "Web Design & Development",
    "Branding & Creative Strategy",
    "AI & Creative Technology",
    "Startup Guide",
  ],
};

const ALLOWED_STATUSES = [
  "New",
  "Under Review",
  "Shortlisted",
  "Rejected",
  "Accepted",
];

const getResumeBucket = () => {
  const db = mongoose.connection.db;

  if (!db) {
    throw new Error("Database connection is not available.");
  }

  return new GridFSBucket(db, {
    bucketName: "resumes",
  });
};

const removeResume = async (fileId) => {
  if (!fileId) return;

  try {
    await getResumeBucket().delete(
      new ObjectId(fileId)
    );
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Resume deletion error:", error.message);
    }
  }
};

// Submit application
export const submitApplication = async (req, res) => {
  let uploadedFileId = null;

  try {
    const {
      applicationType,
      program,
      fullName,
      email,
      phone,
      whatsapp,
      dateOfBirth,
      city,
      state,
      qualification,
      institution,
      degree,
      department,
      currentYear,
      graduationYear,
      skills,
      experience,
      reason,
      portfolio,
      linkedin,
      consent,
    } = req.body;

    const requiredFields = {
      applicationType,
      program,
      fullName,
      email,
      phone,
      dateOfBirth,
      city,
      state,
      qualification,
      institution,
      degree,
      department,
      currentYear,
      graduationYear,
      reason,
    };

    for (const [field, value] of Object.entries(requiredFields)) {
      if (!String(value || "").trim()) {
        return res.status(400).json({
          success: false,
          message: `${field} is required.`,
        });
      }
    }

    if (!ALLOWED_PROGRAMS[applicationType]?.includes(program)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application programme.",
      });
    }

    if (consent !== "true") {
      return res.status(400).json({
        success: false,
        message: "Please accept the declaration.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit mobile number.",
      });
    }

    if (whatsapp && !/^[0-9]{10}$/.test(whatsapp.trim())) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid WhatsApp number.",
      });
    }

    const dob = new Date(dateOfBirth);

    if (
      Number.isNaN(dob.getTime()) ||
      dob.toISOString().slice(0, 10) !== dateOfBirth
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid date of birth.",
      });
    }

    if (dob > new Date()) {
      return res.status(400).json({
        success: false,
        message: "Date of birth cannot be in the future.",
      });
    }

    const year = Number(graduationYear);

    if (
      !Number.isInteger(year) ||
      year < 2000 ||
      year > 2100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid graduation year.",
      });
    }

    if (portfolio && !/^https?:\/\//i.test(portfolio)) {
      return res.status(400).json({
        success: false,
        message: "Portfolio must be a valid HTTP or HTTPS URL.",
      });
    }

    if (linkedin && !/^https?:\/\//i.test(linkedin)) {
      return res.status(400).json({
        success: false,
        message: "LinkedIn must be a valid HTTP or HTTPS URL.",
      });
    }

    // Verify the actual PDF file signature.
    if (req.file) {
      const pdfSignature = req.file.buffer
        .subarray(0, 5)
        .toString("ascii");

      if (
        req.file.mimetype !== "application/pdf" ||
        pdfSignature !== "%PDF-"
      ) {
        return res.status(400).json({
          success: false,
          message: "The uploaded file is not a valid PDF.",
        });
      }

      const bucket = getResumeBucket();
      const fileId = new ObjectId();

      const safeFileName = req.file.originalname
        .replace(/[^a-zA-Z0-9._-]/g, "_")
        .slice(0, 150);

      await new Promise((resolve, reject) => {
        const stream = bucket.openUploadStreamWithId(
          fileId,
          safeFileName,
          {
            contentType: "application/pdf",
            metadata: {
              uploadedFor: "Renderoot application",
            },
          }
        );

        stream.on("error", reject);
        stream.on("finish", resolve);

        stream.end(req.file.buffer);
      });

      uploadedFileId = fileId;
    }

    const application = await Application.create({
      applicationType,
      program,
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      whatsapp: whatsapp?.trim() || "",
      dateOfBirth: dob,
      city: city.trim(),
      state: state.trim(),
      qualification,
      institution: institution.trim(),
      degree: degree.trim(),
      department: department.trim(),
      currentYear,
      graduationYear: year,
      skills: skills?.trim() || "",
      experience: experience?.trim() || "",
      reason: reason.trim(),
      portfolio: portfolio?.trim() || "",
      linkedin: linkedin?.trim() || "",
      resumeFileId: uploadedFileId,
      resumeFileName: uploadedFileId
        ? req.file.originalname
        : "",
    });

    return res.status(201).json({
      success: true,
      message: "Your application has been submitted successfully.",
      application: {
        id: application._id,
        applicationType: application.applicationType,
        program: application.program,
        status: application.status,
        createdAt: application.createdAt,
      },
    });
  } catch (error) {
    console.error("Application submission error:", error);

    if (uploadedFileId) {
      await removeResume(uploadedFileId);
    }

    return res.status(500).json({
      success: false,
      message: "Unable to submit your application. Please try again.",
    });
  }
};

// Get applications for admin
export const getApplications = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

    const filter = {};

    if (req.query.status) {
      if (!ALLOWED_STATUSES.includes(req.query.status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status.",
        });
      }

      filter.status = req.query.status;
    }

    if (req.query.type) {
      if (!["Internship", "Course"].includes(req.query.type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application type.",
        });
      }

      filter.applicationType = req.query.type;
    }

    if (req.query.search?.trim()) {
      const search = req.query.search.trim().slice(0, 100);
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");

      filter.$or = [
        { fullName: regex },
        { email: regex },
        { phone: regex },
        { program: regex },
        { institution: regex },
      ];
    }

    const [applications, total] = await Promise.all([
      Application.find(filter)
        .select("-__v")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Application.countDocuments(filter),
    ]);

    return res.json({
      success: true,
      applications,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get applications error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve applications.",
    });
  }
};

// Get one application
export const getApplicationById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID.",
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.json({
      success: true,
      application,
    });
  } catch (error) {
    console.error("Get application error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve application.",
    });
  }
};

// Update application status
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status.",
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID.",
      });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.json({
      success: true,
      message: "Application status updated.",
      application,
    });
  } catch (error) {
    console.error("Update application status error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update application status.",
    });
  }
};

// Download resume
export const downloadResume = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID.",
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application || !application.resumeFileId) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    const fileId = application.resumeFileId;
    const bucket = getResumeBucket();

    const files = await bucket.find({ _id: fileId }).toArray();

    if (!files.length) {
      return res.status(404).json({
        success: false,
        message: "Resume file not found.",
      });
    }

    const safeName = (application.resumeFileName || "resume.pdf")
      .replace(/[^a-zA-Z0-9._-]/g, "_");

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${safeName}"`
    );

    const downloadStream = bucket.openDownloadStream(fileId);

    downloadStream.on("error", (error) => {
      console.error("Resume download error:", error);

      if (!res.headersSent) {
        res.status(500).json({
          success: false,
          message: "Unable to download resume.",
        });
      } else {
        res.destroy(error);
      }
    });

    downloadStream.pipe(res);
  } catch (error) {
    console.error("Download resume error:", error);

    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: "Unable to download resume.",
      });
    }
  }
};

// Delete application and its resume
export const deleteApplication = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID.",
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    if (application.resumeFileId) {
      await removeResume(application.resumeFileId);
    }

    await application.deleteOne();

    return res.json({
      success: true,
      message: "Application deleted successfully.",
    });
  } catch (error) {
    console.error("Delete application error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete application.",
    });
  }
};
