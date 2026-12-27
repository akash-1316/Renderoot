
import express from "express";

import protectAdmin from "../middleware/authMiddleware.js";

import {
  adminLogin,
  getDashboardStats,
  getContacts,
  updateContactStatus,
  deleteContact,
} from "../controllers/adminController.js";

import {
  getApplications,
  getApplicationById,
  updateApplicationStatus,
  downloadResume,
  deleteApplication,
} from "../controllers/applicationController.js";

const router = express.Router();

// Public admin login
router.post("/login", adminLogin);

// Protected contact dashboard routes
router.get("/stats", protectAdmin, getDashboardStats);

router.get("/contacts", protectAdmin, getContacts);

router.patch(
  "/contacts/:id/status",
  protectAdmin,
  updateContactStatus
);

router.delete(
  "/contacts/:id",
  protectAdmin,
  deleteContact
);

// Protected application management routes
router.get(
  "/applications",
  protectAdmin,
  getApplications
);

router.get(
  "/applications/:id",
  protectAdmin,
  getApplicationById
);

router.patch(
  "/applications/:id/status",
  protectAdmin,
  updateApplicationStatus
);

router.get(
  "/applications/:id/resume",
  protectAdmin,
  downloadResume
);

router.delete(
  "/applications/:id",
  protectAdmin,
  deleteApplication
);

export default router;
