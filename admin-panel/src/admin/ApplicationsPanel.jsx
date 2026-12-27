
import { useCallback, useEffect, useState } from "react";
import {
  FaSearch,
  FaEye,
  FaTrash,
  FaArrowLeft,
  FaArrowRight,
  FaDownload,
  FaTimes,
  FaSyncAlt,
} from "react-icons/fa";

import {
  adminRequest,
  getAdminToken,
} from "./adminApi";

const APPLICATION_STATUSES = [
  "New",
  "Under Review",
  "Shortlisted",
  "Rejected",
  "Accepted",
];

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

function ApplicationsPanel() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 1,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "—";

  const loadApplications = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
      });

      if (search.trim()) params.set("search", search.trim());
      if (status) params.set("status", status);
      if (type) params.set("type", type);

      const response = await adminRequest(
        `/api/admin/applications?${params.toString()}`
      );

      setApplications(response.applications || []);
      setPagination(
        response.pagination || { total: 0, totalPages: 1 }
      );
    } catch (err) {
      setError(err.message || "Unable to load applications.");
    } finally {
      setLoading(false);
    }
  }, [page, search, status, type]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const updateApplicationStatus = async (id, newStatus) => {
    try {
      setActionLoading(true);

      const response = await adminRequest(
        `/api/admin/applications/${id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({ status: newStatus }),
        }
      );

      if (selected?._id === id) {
        setSelected(response.application);
      }

      await loadApplications();
    } catch (err) {
      window.alert(err.message || "Unable to update status.");
    } finally {
      setActionLoading(false);
    }
  };

  const deleteApplication = async (id) => {
    const confirmed = window.confirm(
      "Permanently delete this application and its uploaded resume?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);

      await adminRequest(`/api/admin/applications/${id}`, {
        method: "DELETE",
      });

      setSelected(null);
      await loadApplications();
    } catch (err) {
      window.alert(err.message || "Unable to delete application.");
    } finally {
      setActionLoading(false);
    }
  };

  const downloadResume = async (application) => {
    try {
      if (!application.resumeFileId) {
        window.alert("No resume was uploaded for this application.");
        return;
      }

      const response = await fetch(
        `${API_URL}/api/admin/applications/${application._id}/resume`,
        {
          headers: {
            Authorization: `Bearer ${getAdminToken()}`,
          },
        }
      );

      if (!response.ok) {
        let message = "Unable to download resume.";

        try {
          const result = await response.json();
          message = result.message || message;
        } catch {
          // Keep the default message if the response is not JSON.
        }

        throw new Error(message);
      }

      const blob = await response.blob();
      const objectUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = objectUrl;
      link.download =
        application.resumeFileName || "applicant-resume.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(objectUrl);
    } catch (err) {
      window.alert(err.message || "Resume download failed.");
    }
  };

  const renderStatusSelect = (application) => (
    <select
      className="status-select"
      value={application.status}
      disabled={actionLoading}
      onChange={(event) =>
        updateApplicationStatus(application._id, event.target.value)
      }
      aria-label={`Change status for ${application.fullName}`}
    >
      {APPLICATION_STATUSES.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  );

  const detail = (label, value) => (
    <div className="modal-detail" key={label}>
      <span>{label}</span>
      <p>{value || "—"}</p>
    </div>
  );

  return (
    <>
      <section className="admin-inquiries-panel applications-panel">
        <div className="panel-heading">
          <div>
            <span className="admin-eyebrow">CANDIDATE MANAGEMENT</span>
            <h2>Applications</h2>
            <p>
              Review internship and course applications submitted
              through the Renderoot website.
            </p>
          </div>

          <button
            className="refresh-button"
            onClick={loadApplications}
            disabled={loading}
          >
            <FaSyncAlt className={loading ? "spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="applications-total">
          <span>TOTAL MATCHING APPLICATIONS</span>
          <strong>{pagination.total}</strong>
        </div>

        <div className="admin-toolbar">
          <div className="admin-search">
            <FaSearch />
            <input
              type="search"
              placeholder="Search name, email, phone or programme..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </div>

          <select
            className="admin-filter-select"
            value={type}
            onChange={(event) => {
              setType(event.target.value);
              setPage(1);
            }}
          >
            <option value="">All Application Types</option>
            <option value="Internship">Internship</option>
            <option value="Course">Course</option>
          </select>

          <select
            className="admin-filter-select"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
          >
            <option value="">All Statuses</option>
            {APPLICATION_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <div className="admin-error" role="alert">
            {error}
            <button onClick={loadApplications}>Try again</button>
          </div>
        )}

        <div className="admin-table-scroll">
          <table className="admin-table applications-table">
            <thead>
              <tr>
                <th>APPLICANT</th>
                <th>TYPE</th>
                <th>PROGRAMME</th>
                <th>DATE</th>
                <th>STATUS</th>
                <th>DETAILS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="admin-empty">
                    Loading applications...
                  </td>
                </tr>
              ) : applications.length === 0 ? (
                <tr>
                  <td colSpan="6" className="admin-empty">
                    No applications found.
                  </td>
                </tr>
              ) : (
                applications.map((application) => (
                  <tr key={application._id}>
                    <td>
                      <strong className="client-name">
                        {application.fullName}
                      </strong>
                      <span className="client-email">
                        {application.email}
                      </span>
                    </td>

                    <td>{application.applicationType}</td>
                    <td>{application.program}</td>
                    <td>{formatDate(application.createdAt)}</td>
                    <td>{renderStatusSelect(application)}</td>
                    <td>
                      <button
                        className="view-inquiry-button"
                        onClick={() => setSelected(application)}
                      >
                        <FaEye />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="admin-mobile-inquiries application-mobile-list">
          {loading ? (
            <div className="mobile-inquiry-empty">
              Loading applications...
            </div>
          ) : applications.length === 0 ? (
            <div className="mobile-inquiry-empty">
              No applications found.
            </div>
          ) : (
            applications.map((application) => (
              <article
                className="mobile-inquiry-card"
                key={application._id}
              >
                <div className="mobile-inquiry-top">
                  <div className="mobile-client">
                    <div className="client-avatar">
                      {application.fullName?.charAt(0)?.toUpperCase() || "A"}
                    </div>
                    <div>
                      <strong>{application.fullName}</strong>
                      <a href={`mailto:${application.email}`}>
                        {application.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mobile-inquiry-meta">
                  <div>
                    <span>TYPE</span>
                    <strong>{application.applicationType}</strong>
                  </div>
                  <div>
                    <span>PROGRAMME</span>
                    <strong>{application.program}</strong>
                  </div>
                </div>

                <div className="mobile-inquiry-actions">
                  {renderStatusSelect(application)}

                  <button
                    className="view-inquiry-button"
                    onClick={() => setSelected(application)}
                  >
                    <FaEye />
                    View details
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        <div className="admin-pagination">
          <span>
            Showing {applications.length} of {pagination.total} applications
          </span>

          <div className="pagination-actions">
            <button
              disabled={page <= 1 || loading}
              onClick={() => setPage((value) => value - 1)}
            >
              <FaArrowLeft />
              Previous
            </button>

            <span>
              {page} / {Math.max(1, pagination.totalPages)}
            </span>

            <button
              disabled={page >= pagination.totalPages || loading}
              onClick={() => setPage((value) => value + 1)}
            >
              Next
              <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="admin-modal-overlay"
          onClick={() => !actionLoading && setSelected(null)}
        >
          <div
            className="admin-modal application-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-heading"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <span className="admin-eyebrow">APPLICANT PROFILE</span>
                <h2 id="application-heading">Application Details</h2>
              </div>

              <button
                className="modal-close"
                onClick={() => setSelected(null)}
                disabled={actionLoading}
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>

            <div className="application-detail-grid">
              {detail("FULL NAME", selected.fullName)}
              {detail("EMAIL", selected.email)}
              {detail("PHONE", selected.phone)}
              {detail("WHATSAPP", selected.whatsapp)}
              {detail("DATE OF BIRTH", selected.dateOfBirth)}
              {detail("CITY", selected.city)}
              {detail("STATE", selected.state)}
              {detail("APPLICATION TYPE", selected.applicationType)}
              {detail("PROGRAMME", selected.program)}
              {detail("QUALIFICATION", selected.qualification)}
              {detail("INSTITUTION", selected.institution)}
              {detail("DEGREE", selected.degree)}
              {detail("DEPARTMENT", selected.department)}
              {detail("CURRENT YEAR", selected.currentYear)}
              {detail("GRADUATION YEAR", selected.graduationYear)}
              {detail("SKILLS", selected.skills)}
              {detail("EXPERIENCE", selected.experience)}
              {detail("REASON FOR APPLYING", selected.reason)}
              {detail("PORTFOLIO", selected.portfolio)}
              {detail("LINKEDIN", selected.linkedin)}
              {detail("SUBMITTED ON", formatDate(selected.createdAt))}
            </div>

            <div className="modal-detail">
              <span>APPLICATION STATUS</span>
              {renderStatusSelect(selected)}
            </div>

            {selected.resumeFileId ? (
              <button
                className="application-download-button"
                onClick={() => downloadResume(selected)}
              >
                <FaDownload />
                Download Resume PDF
              </button>
            ) : (
              <p className="application-no-resume">
                No resume was attached to this application.
              </p>
            )}

            <button
              className="delete-inquiry-button"
              disabled={actionLoading}
              onClick={() => deleteApplication(selected._id)}
            >
              <FaTrash />
              Delete Application
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ApplicationsPanel;
