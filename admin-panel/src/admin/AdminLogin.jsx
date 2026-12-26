
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaArrowRight, FaLock } from "react-icons/fa";
import { adminRequest, saveAdminToken } from "./adminApi";
import "./Admin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));

    if (error) setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const data = await adminRequest("/api/admin/login", {
        method: "POST",
        body: JSON.stringify(form),
      });

      saveAdminToken(data.token);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">
      <div className="login-decoration login-decoration-one" />
      <div className="login-decoration login-decoration-two" />

      <div className="login-side-note">
        <span>CREATIVE THINKING.</span>
        <span>STRATEGIC EXECUTION.</span>
      </div>

      <section className="admin-login-card">
        <a href="/" className="admin-logo-link" aria-label="Renderoot home">
          <img
            src="/images/Renderoot Jpg.jpg"
            alt="Renderoot"
            className="admin-logo login-logo"
          />
        </a>

        <div className="login-heading">
          <span className="admin-eyebrow">PRIVATE WORKSPACE</span>
          <h1>
            Welcome <span>Back.</span>
          </h1>
          <p>
            Sign in to manage your Renderoot client inquiries and conversations.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="admin-field">
            <label htmlFor="admin-email">EMAIL ADDRESS</label>
            <input
              id="admin-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              autoComplete="username"
              maxLength={254}
              required
            />
          </div>

          <div className="admin-field">
            <label htmlFor="admin-password">PASSWORD</label>

            <div className="password-input-wrapper">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {error && (
            <div className="admin-error" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="admin-primary-button"
            disabled={loading}
          >
            <span>{loading ? "SIGNING IN..." : "SIGN IN TO WORKSPACE"}</span>
            {!loading && <FaArrowRight />}
          </button>
        </form>

        <div className="login-security-note">
          <FaLock />
          <span>SECURE RENDEROOT ADMINISTRATION</span>
        </div>
      </section>

      <div className="login-bottom-note">
        <span>RENDEROOT</span>
        <span>IDEAS INTO IMPACT.</span>
      </div>
    </main>
  );
}

export default AdminLogin;
