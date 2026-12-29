
import express from "express";
import { rateLimit } from "express-rate-limit";

import upload from "../middleware/uploadMiddleware.js";

import {
  submitApplication,
} from "../controllers/applicationController.js";

const router = express.Router();

// Rate limiter applies only to application submissions
const applicationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many applications. Please try again later.",
  },
});

// Submit application
router.post(
  "/",
  applicationLimiter,
  (req, res, next) => {
    upload.single("resume")(req, res, (error) => {
      if (error) {
        return res.status(400).json({
          success: false,
          message:
            error.code === "LIMIT_FILE_SIZE"
              ? "Resume must be below 5 MB."
              : error.message,
        });
      }

      next();
    });
  },
  submitApplication
);

export default router;
