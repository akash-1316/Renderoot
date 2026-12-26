
import express from "express";

import protectAdmin from "../middleware/authMiddleware.js";

import {
  adminLogin,
  getDashboardStats,
  getContacts,
  updateContactStatus,
  deleteContact,
} from "../controllers/adminController.js";

const router = express.Router();

// Public admin login
router.post("/login", adminLogin);

// Protected dashboard routes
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

export default router;
