
const handleSubmit = async (event) => {
  event.preventDefault();
  setSubmitMessage("");

  if (!validateForm()) {
    setSubmitMessage("Please correct the highlighted fields.");
    return;
  }

  const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "");

  if (!API_URL) {
    setSubmitMessage("API URL is missing. Please configure VITE_API_URL.");
    return;
  }

  setSubmitting(true);

  try {
    const formData = new FormData();

    formData.append("applicationType", applicationType);
    formData.append("program", program);

    Object.entries(form).forEach(([key, value]) => {
      if (key === "resume") return;

      formData.append(
        key,
        key === "consent" ? String(value) : value
      );
    });

    if (form.resume) {
      formData.append("resume", form.resume);
    }

    const response = await fetch(`${API_URL}/api/applications`, {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Application submission failed."
      );
    }

    setSubmitMessage(
      result.message || "Your application was submitted successfully!"
    );

    setForm(initialForm);
    setResumeName("");
    setErrors({});

    const resumeInput = document.getElementById("resume");
    if (resumeInput) resumeInput.value = "";

  } catch (error) {
    console.error("Application submission error:", error);

    setSubmitMessage(
      error.message || "Unable to submit your application. Please try again."
    );
  } finally {
    setSubmitting(false);
  }
};
