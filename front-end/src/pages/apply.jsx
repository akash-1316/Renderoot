
import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Upload,
  User,
  GraduationCap,
  BriefcaseBusiness,
  FileText,
} from "lucide-react";

import "../styles/Apply.css";

const internshipPrograms = [
  "Editing and Designing",
  "Content Creation",
  "Cinematography & Photography",
];

const courses = [
  "Editing and Designing",
  "Content Creation",
  "Cinematography & Photography",
  "Digital Marketing",
  "Film Production",
  "Web Design & Development",
  "Branding & Creative Strategy",
  "AI & Creative Technology",
  "Startup Guide",
];

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  whatsapp: "",
  dateOfBirth: "",
  city: "",
  state: "",
  qualification: "",
  institution: "",
  degree: "",
  department: "",
  currentYear: "",
  graduationYear: "",
  skills: "",
  experience: "",
  reason: "",
  portfolio: "",
  linkedin: "",
  resume: null,
  consent: false,
};

function Apply() {
  const [searchParams] = useSearchParams();

  const initialType =
    searchParams.get("type") === "Course" ? "Course" : "Internship";

  const initialProgram = searchParams.get("program") || "";

  const [applicationType, setApplicationType] = useState(initialType);
  const [program, setProgram] = useState(initialProgram);
  const [form, setForm] = useState(initialForm);
  const [resumeName, setResumeName] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const availablePrograms =
    applicationType === "Internship"
      ? internshipPrograms
      : courses;

  const handleTypeChange = (event) => {
    const newType = event.target.value;

    setApplicationType(newType);
    setProgram("");
    setErrors({});
    setSubmitMessage("");
    setSubmitSuccess(false);
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (
      file.type !== "application/pdf" ||
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setErrors((previous) => ({
        ...previous,
        resume: "Please upload your resume in PDF format.",
      }));

      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((previous) => ({
        ...previous,
        resume: "Resume size must be below 5 MB.",
      }));

      event.target.value = "";
      return;
    }

    setForm((previous) => ({
      ...previous,
      resume: file,
    }));

    setResumeName(file.name);

    setErrors((previous) => ({
      ...previous,
      resume: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (form.whatsapp && !/^[0-9]{10}$/.test(form.whatsapp)) {
      newErrors.whatsapp = "Enter a valid 10-digit WhatsApp number.";
    }

    if (!form.dateOfBirth) {
      newErrors.dateOfBirth = "Please select your date of birth.";
    }

    if (!form.city.trim()) {
      newErrors.city = "Please enter your city.";
    }

    if (!form.state.trim()) {
      newErrors.state = "Please enter your state.";
    }

    if (!form.qualification) {
      newErrors.qualification = "Please select your qualification.";
    }

    if (!form.institution.trim()) {
      newErrors.institution = "Please enter your institution name.";
    }

    if (!form.degree.trim()) {
      newErrors.degree = "Please enter your course or degree.";
    }

    if (!form.department.trim()) {
      newErrors.department = "Please enter your department.";
    }

    if (!form.currentYear) {
      newErrors.currentYear = "Please select your current year.";
    }

    const graduationYear = Number(form.graduationYear);

    if (
      !form.graduationYear ||
      !Number.isInteger(graduationYear) ||
      graduationYear < 2000 ||
      graduationYear > 2100
    ) {
      newErrors.graduationYear = "Enter a valid graduation year.";
    }

    if (!program || !availablePrograms.includes(program)) {
      newErrors.program = "Please select a valid programme.";
    }

    if (!form.reason.trim()) {
      newErrors.reason = "Please tell us why you want to join.";
    }

    if (!form.consent) {
      newErrors.consent = "Please accept the declaration to continue.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // APPLICATION SUBMISSION
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    setSubmitMessage("");
    setSubmitSuccess(false);

    if (!validateForm()) {
      setSubmitMessage("Please correct the highlighted fields.");
      return;
    }

    const API_URL = import.meta.env.VITE_API_URL
      ?.trim()
      .replace(/\/+$/, "");

    if (!API_URL) {
      setSubmitMessage(
        "API URL is missing. Please configure VITE_API_URL."
      );
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();

      formData.append("applicationType", applicationType);
      formData.append("program", program);

      Object.entries(form).forEach(([key, value]) => {
        if (key === "resume") return;

        if (value !== null && value !== undefined) {
          formData.append(key, String(value));
        }
      });

      if (form.resume instanceof File) {
        formData.append("resume", form.resume);
      }

      const response = await fetch(
        `${API_URL}/api/applications`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message ||
          result.error ||
          `Application submission failed (${response.status}).`
        );
      }

      setSubmitSuccess(true);

      setSubmitMessage(
        result.message ||
        "Your application has been submitted successfully!"
      );

      setForm(initialForm);
      setResumeName("");
      setErrors({});

      const resumeInput = document.getElementById("resume");

      if (resumeInput) {
        resumeInput.value = "";
      }

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    } catch (error) {
      console.error("Application submission error:", error);

      setSubmitSuccess(false);

      setSubmitMessage(
        error.message ||
        "Unable to submit your application. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field) =>
    errors[field] ? "apply-input invalid" : "apply-input";

  return (
    <div className="apply-page">

      {/* HEADER */}
      <section className="apply-hero">
        <div className="apply-hero-inner">
          <Link to="/internships" className="apply-back-link">
            <ArrowLeft size={16} />
            Back to programmes
          </Link>

          <span className="apply-eyebrow">
            RENDEROOT / APPLICATION
          </span>

          <h1>
            Start Your
            <br />
            <span>Journey With Us.</span>
          </h1>

          <p>
            Complete the application form below.
            Share your details and tell us what you
            would like to learn with Renderoot.
          </p>
        </div>
      </section>

      {/* FORM */}
      <section className="apply-form-section">
        <div className="apply-form-container">

          <div className="apply-form-heading">
            <span>APPLICATION FORM</span>
            <h2>Applicant Information</h2>
            <p>
              Fields marked with <span>*</span> are required.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>

            {/* PROGRAMME */}
            <div className="apply-form-block">
              <div className="apply-block-heading">
                <div className="apply-block-icon">
                  <BriefcaseBusiness />
                </div>

                <div>
                  <span>01 / PROGRAMME</span>
                  <h3>Choose Your Programme</h3>
                </div>
              </div>

              <div className="apply-grid">
                <div className="apply-field">
                  <label htmlFor="applicationType">
                    Application Type <span>*</span>
                  </label>

                  <select
                    id="applicationType"
                    value={applicationType}
                    onChange={handleTypeChange}
                    required
                  >
                    <option value="Internship">Internship</option>
                    <option value="Course">Course</option>
                  </select>
                </div>

                <div className="apply-field">
                  <label htmlFor="program">
                    Select Programme <span>*</span>
                  </label>

                  <select
                    id="program"
                    value={program}
                    onChange={(event) => {
                      setProgram(event.target.value);

                      setErrors((previous) => ({
                        ...previous,
                        program: "",
                      }));
                    }}
                    className={inputClass("program")}
                    required
                  >
                    <option value="">Choose a programme</option>

                    {availablePrograms.map((item) => (
                      <option value={item} key={item}>
                        {item}
                      </option>
                    ))}
                  </select>

                  {errors.program && (
                    <small className="apply-error">
                      {errors.program}
                    </small>
                  )}
                </div>
              </div>
            </div>

            {/* PERSONAL DETAILS */}
            <div className="apply-form-block">
              <div className="apply-block-heading">
                <div className="apply-block-icon">
                  <User />
                </div>

                <div>
                  <span>02 / PERSONAL DETAILS</span>
                  <h3>About You</h3>
                </div>
              </div>

              <div className="apply-grid">

                <div className="apply-field">
                  <label htmlFor="fullName">
                    Full Name <span>*</span>
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={handleChange}
                    className={inputClass("fullName")}
                  />

                  {errors.fullName && (
                    <small className="apply-error">{errors.fullName}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="dateOfBirth">
                    Date of Birth <span>*</span>
                  </label>

                  <input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    value={form.dateOfBirth}
                    onChange={handleChange}
                    className={inputClass("dateOfBirth")}
                  />

                  {errors.dateOfBirth && (
                    <small className="apply-error">{errors.dateOfBirth}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="email">
                    Email Address <span>*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass("email")}
                  />

                  {errors.email && (
                    <small className="apply-error">{errors.email}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="phone">
                    Mobile Number <span>*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass("phone")}
                  />

                  {errors.phone && (
                    <small className="apply-error">{errors.phone}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="whatsapp">
                    WhatsApp Number
                  </label>

                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="WhatsApp number (optional)"
                    value={form.whatsapp}
                    onChange={handleChange}
                    className={inputClass("whatsapp")}
                  />

                  {errors.whatsapp && (
                    <small className="apply-error">{errors.whatsapp}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="city">
                    City <span>*</span>
                  </label>

                  <input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="Your city"
                    value={form.city}
                    onChange={handleChange}
                    className={inputClass("city")}
                  />

                  {errors.city && (
                    <small className="apply-error">{errors.city}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="state">
                    State <span>*</span>
                  </label>

                  <input
                    id="state"
                    name="state"
                    type="text"
                    placeholder="Your state"
                    value={form.state}
                    onChange={handleChange}
                    className={inputClass("state")}
                  />

                  {errors.state && (
                    <small className="apply-error">{errors.state}</small>
                  )}
                </div>

              </div>
            </div>

            {/* EDUCATION */}
            <div className="apply-form-block">
              <div className="apply-block-heading">
                <div className="apply-block-icon">
                  <GraduationCap />
                </div>

                <div>
                  <span>03 / EDUCATION</span>
                  <h3>Educational Background</h3>
                </div>
              </div>

              <div className="apply-grid">

                <div className="apply-field">
                  <label htmlFor="qualification">
                    Current Qualification <span>*</span>
                  </label>

                  <select
                    id="qualification"
                    name="qualification"
                    value={form.qualification}
                    onChange={handleChange}
                    className={inputClass("qualification")}
                  >
                    <option value="">Select qualification</option>
                    <option value="School">School</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Undergraduate">Undergraduate</option>
                    <option value="Postgraduate">Postgraduate</option>
                    <option value="Graduate">Graduate</option>
                    <option value="Other">Other</option>
                  </select>

                  {errors.qualification && (
                    <small className="apply-error">{errors.qualification}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="institution">
                    College / Institution <span>*</span>
                  </label>

                  <input
                    id="institution"
                    name="institution"
                    type="text"
                    placeholder="Enter institution name"
                    value={form.institution}
                    onChange={handleChange}
                    className={inputClass("institution")}
                  />

                  {errors.institution && (
                    <small className="apply-error">{errors.institution}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="degree">
                    Course / Degree <span>*</span>
                  </label>

                  <input
                    id="degree"
                    name="degree"
                    type="text"
                    placeholder="e.g. B.Tech, B.Sc, MBA"
                    value={form.degree}
                    onChange={handleChange}
                    className={inputClass("degree")}
                  />

                  {errors.degree && (
                    <small className="apply-error">{errors.degree}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="department">
                    Department / Specialization <span>*</span>
                  </label>

                  <input
                    id="department"
                    name="department"
                    type="text"
                    placeholder="e.g. CSE, ECE, Mechanical"
                    value={form.department}
                    onChange={handleChange}
                    className={inputClass("department")}
                  />

                  {errors.department && (
                    <small className="apply-error">{errors.department}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="currentYear">
                    Current Year of Study <span>*</span>
                  </label>

                  <select
                    id="currentYear"
                    name="currentYear"
                    value={form.currentYear}
                    onChange={handleChange}
                    className={inputClass("currentYear")}
                  >
                    <option value="">Select current year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Completed">Completed</option>
                    <option value="Not Applicable">Not Applicable</option>
                  </select>

                  {errors.currentYear && (
                    <small className="apply-error">{errors.currentYear}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="graduationYear">
                    Expected / Actual Graduation Year <span>*</span>
                  </label>

                  <input
                    id="graduationYear"
                    name="graduationYear"
                    type="number"
                    min="2000"
                    max="2100"
                    placeholder="e.g. 2027"
                    value={form.graduationYear}
                    onChange={handleChange}
                    className={inputClass("graduationYear")}
                  />

                  {errors.graduationYear && (
                    <small className="apply-error">{errors.graduationYear}</small>
                  )}
                </div>

              </div>
            </div>

            {/* EXPERIENCE */}
            <div className="apply-form-block">
              <div className="apply-block-heading">
                <div className="apply-block-icon">
                  <BriefcaseBusiness />
                </div>

                <div>
                  <span>04 / YOUR EXPERIENCE</span>
                  <h3>Skills & Interests</h3>
                </div>
              </div>

              <div className="apply-grid">

                <div className="apply-field apply-full-width">
                  <label htmlFor="skills">Skills</label>

                  <textarea
                    id="skills"
                    name="skills"
                    rows="3"
                    placeholder="Mention your technical or creative skills"
                    value={form.skills}
                    onChange={handleChange}
                  />
                </div>

                <div className="apply-field apply-full-width">
                  <label htmlFor="experience">Previous Experience</label>

                  <textarea
                    id="experience"
                    name="experience"
                    rows="3"
                    placeholder="Mention projects, internships, or relevant experience (optional)"
                    value={form.experience}
                    onChange={handleChange}
                  />
                </div>

                <div className="apply-field apply-full-width">
                  <label htmlFor="reason">
                    Why do you want to join Renderoot? <span>*</span>
                  </label>

                  <textarea
                    id="reason"
                    name="reason"
                    rows="4"
                    placeholder="Tell us about your interests and goals"
                    value={form.reason}
                    onChange={handleChange}
                    className={inputClass("reason")}
                  />

                  {errors.reason && (
                    <small className="apply-error">{errors.reason}</small>
                  )}
                </div>

                <div className="apply-field">
                  <label htmlFor="portfolio">Portfolio Link</label>

                  <input
                    id="portfolio"
                    name="portfolio"
                    type="url"
                    placeholder="https://..."
                    value={form.portfolio}
                    onChange={handleChange}
                  />
                </div>

                <div className="apply-field">
                  <label htmlFor="linkedin">LinkedIn Profile</label>

                  <input
                    id="linkedin"
                    name="linkedin"
                    type="url"
                    placeholder="https://linkedin.com/in/..."
                    value={form.linkedin}
                    onChange={handleChange}
                  />
                </div>

              </div>
            </div>

            {/* RESUME */}
            <div className="apply-form-block">
              <div className="apply-block-heading">
                <div className="apply-block-icon">
                  <FileText />
                </div>

                <div>
                  <span>05 / DOCUMENTS</span>
                  <h3>Upload Your Resume</h3>
                </div>
              </div>

              <label className="apply-upload-box" htmlFor="resume">
                <Upload size={28} />

                <strong>
                  {resumeName || "Click to upload your resume"}
                </strong>

                <span>PDF format only · Maximum 5 MB · Optional</span>

                <input
                  id="resume"
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleResumeChange}
                />
              </label>

              {errors.resume && (
                <small className="apply-error">{errors.resume}</small>
              )}
            </div>

            {/* DECLARATION */}
            <div className="apply-declaration">
              <label className="apply-checkbox">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                />

                <span>
                  I confirm that the information provided above is
                  accurate to the best of my knowledge, and I agree
                  to be contacted by Renderoot regarding this application.
                  <strong> *</strong>
                </span>
              </label>

              {errors.consent && (
                <small className="apply-error">{errors.consent}</small>
              )}
            </div>

            {/* SUBMISSION MESSAGE */}
            {submitMessage && (
              <div
                className="apply-submit-message"
                role="status"
                aria-live="polite"
                style={{
                  color: submitSuccess ? "#16803c" : "#cc0000",
                }}
              >
                {submitMessage}
              </div>
            )}

            {/* SUBMIT */}
            <div className="apply-submit-area">
              <button
                type="submit"
                className="apply-submit-btn"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit Application"}
                <ArrowRight size={18} />
              </button>

              <p>
                No payment is required to submit this application.
              </p>
            </div>

          </form>
        </div>
      </section>
    </div>
  );
}

export default Apply;
