
import Contact from "../models/Contact.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// PUBLIC: Submit contact inquiry
export const createContact = async (req, res) => {
  try {
    const { name, email, service, message } = req.body;

    if (
      !name?.trim() ||
      !email?.trim() ||
      !service?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      service.length > 100 ||
      message.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    const inquiry = await Contact.create({
      name,
      email,
      service,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Your inquiry has been submitted successfully.",
      inquiryId: inquiry._id,
    });
  } catch (error) {
    console.error("Contact submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your inquiry. Please try again.",
    });
  }
};
