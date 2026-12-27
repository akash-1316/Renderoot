
import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import {
  submitApplication,
} from "../controllers/applicationController.js";

const router = express.Router();

router.post(
  "/",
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
