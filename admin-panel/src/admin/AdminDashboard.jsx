
import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  FaEnvelope,
  FaRegClock,
  FaPhone,
  FaCheckCircle,
  FaChartLine,
  FaSearch,
  FaSyncAlt,
  FaSignOutAlt,
  FaEye,
  FaTrash,
  FaTimes,
  FaArrowLeft,
  FaArrowRight,
  FaExternalLinkAlt,
  FaBars,
  FaFileAlt,
} from "react-icons/fa";

import {
  adminRequest,
  clearAdminToken,
  getAdminToken,
} from "./adminApi";

import ApplicationsPanel from "./ApplicationsPanel";

import "./Admin.css";

const STATUSES = [
  "New",
  "Contacted",
  "In Progress",
  "Completed",
];

function AdminDashboard() {
  const navigate = useNavigate();

  // Dashboard section
  const [activeSection, setActiveSection] = useState("inquiries");

  // Inquiry statistics
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    contacted: 0,
    inProgress: 0,
    completed: 0,
  });

  // Inquiry data
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 1,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Logout
  const logout = useCallback(() => {
    clearAdminToken();
    navigate("/admin", { replace: true });
  }, [navigate]);

  // Load inquiry dashboard
  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
      });

      if (search.trim()) {
        params.set("search", search.trim());
      }

      if (filter) {
        params.set("status", filter);
      }

      const [statsResponse, contactsResponse] = await Promise.all([
        adminRequest("/api/admin/stats"),
        adminRequest(
          `/api/admin/contacts?${params.toString()}`
        ),
      ]);

      setStats(statsResponse.stats);
      setContacts(contactsResponse.contacts);
      setPagination(contactsResponse.pagination);
    } catch (err) {
      if (!getAdminToken()) {
        logout();
        return;
      }

      setError(err.message || "Unable to load dashboard.");
    } finally {
      setLoading(false);
    }
  }, [page, search, filter, logout]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  // Close inquiry modal using Escape
  useEffect(() => {
    if (!selected) return;

    const handleEscape = (event) => {
      if (event.key === "Escape" && !actionLoading) {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selected, actionLoading]);

  // Change inquiry status
  const updateStatus = async (id, status) => {
    try {
      setActionLoading(true);

      const response = await adminRequest(
        `/api/admin/contacts/${id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({ status }),
        }
      );

      setSelected(response.contact);
      await loadDashboard();
    } catch (err) {
      window.alert(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // Delete inquiry
  const deleteInquiry = async (id) => {
    if (!window.confirm("Permanently delete this inquiry?")) {
      return;
    }

    try {
      setActionLoading(true);

      await adminRequest(`/api/admin/contacts/${id}`, {
        method: "DELETE",
      });

      setSelected(null);
      await loadDashboard();
    } catch (err) {
      window.alert(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // Format date
  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  // Inquiry statistics cards
  const cards = [
    {
      label: "TOTAL INQUIRIES",
      value: stats.total,
      icon: <FaEnvelope />,
      color: "red",
    },
    {
      label: "NEW INQUIRIES",
      value: stats.new,
      icon: <FaRegClock />,
      color: "orange",
    },
    {
      label: "CONTACTED",
      value: stats.contacted,
      icon: <FaPhone />,
      color: "blue",
    },
    {
      label: "IN PROGRESS",
      value: stats.inProgress,
      icon: <FaChartLine />,
      color: "purple",
    },
    {
      label: "COMPLETED",
      value: stats.completed,
      icon: <FaCheckCircle />,
      color: "green",
    },
  ];

  // Inquiry status dropdown
  const renderStatusSelect = (contact) => (
    <select
      className={`status-select status-${contact.status
        .toLowerCase()
        .replace(/\s+/g, "-")}`}
      value={contact.status}
      disabled={actionLoading}
      onChange={(event) =>
        updateStatus(contact._id, event.target.value)
      }
      aria-label={`Change status for ${contact.name}`}
    >
      {STATUSES.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );

  // View inquiry button
  const renderViewButton = (contact) => (
    <button
      className="view-inquiry-button"
      onClick={() => setSelected(contact)}
      aria-label={`View inquiry from ${contact.name}`}
    >
      <FaEye />
      <span>View details</span>
    </button>
  );

  // Switch dashboard section
  const changeSection = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    setSelected(null);
  };

  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}
      <aside
        className={`admin-sidebar ${
          mobileMenuOpen ? "mobile-open" : ""
        }`}
      >
        <a
          href="/"
          className="admin-logo-link sidebar-logo-link"
        >
          <img
            src="/images/Logo.png"
            alt="Renderoot"
            className="admin-logo sidebar-logo"
          />
        </a>

        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        {/* Inquiries navigation */}
        <button
          type="button"
          className={`sidebar-nav-item ${
            activeSection === "inquiries" ? "active" : ""
          }`}
          onClick={() => changeSection("inquiries")}
        >
          <FaEnvelope />
          <span>Inquiries</span>
          <span className="sidebar-count">
            {stats.new}
          </span>
        </button>

        {/* Applications navigation */}
        <button
          type="button"
          className={`sidebar-nav-item ${
            activeSection === "applications" ? "active" : ""
          }`}
          onClick={() => changeSection("applications")}
        >
          <FaFileAlt />
          <span>Applications</span>
        </button>

        {/* Sidebar bottom */}
        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">R</div>

            <div>
              <strong>Renderoot Admin</strong>
              <span>Administrator</span>
            </div>
          </div>

          <button
            className="logout-button"
            onClick={logout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">

        {/* Mobile topbar */}
        <header className="admin-mobile-topbar">
          <a href="/" className="admin-logo-link">
            <img
              src="/images/Logo.png"
              alt="Renderoot"
              className="admin-logo mobile-logo"
            />
          </a>

          <button
            className="mobile-menu-button"
            onClick={() =>
              setMobileMenuOpen((open) => !open)
            }
            aria-label={
              mobileMenuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </header>

        {/* Mobile backdrop */}
        {mobileMenuOpen && (
          <button
            className="mobile-menu-backdrop"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Page header */}
        <header className="admin-header">
          <div>
            <span className="admin-eyebrow">
              OVERVIEW /{" "}
              {activeSection === "inquiries"
                ? "INQUIRIES"
                : "APPLICATIONS"}
            </span>

            <h1>
              {activeSection === "inquiries"
                ? "Dashboard"
                : "Applications"}
              <span>.</span>
            </h1>

            <p>
              {activeSection === "inquiries"
                ? "Manage your client conversations and requests."
                : "Review and manage internship and course applications."}
            </p>
          </div>

          {activeSection === "inquiries" && (
            <button
              className="refresh-button"
              onClick={loadDashboard}
              disabled={loading}
            >
              <FaSyncAlt
                className={loading ? "spin" : ""}
              />
              <span>Refresh</span>
            </button>
          )}
        </header>

        {/* =====================================
            INQUIRIES SECTION
        ====================================== */}

        {activeSection === "inquiries" && (
          <>
            {/* Statistics */}
            <section className="admin-stats-grid">
              {cards.map((card) => (
                <div
                  className="admin-stat-card"
                  key={card.label}
                >
                  <div className={`stat-icon ${card.color}`}>
                    {card.icon}
                  </div>

                  <span>{card.label}</span>
                  <strong>{card.value}</strong>
                </div>
              ))}
            </section>

            {/* Inquiry panel */}
            <section className="admin-inquiries-panel">
              <div className="panel-heading">
                <div>
                  <span className="admin-eyebrow">
                    CLIENT COMMUNICATION
                  </span>

                  <h2>Contact Inquiries</h2>

                  <p>
                    Review and manage messages received from your website.
                  </p>
                </div>
              </div>

              {/* Search and filter */}
              <div className="admin-toolbar">
                <div className="admin-search">
                  <FaSearch />

                  <input
                    type="search"
                    placeholder="Search clients, email or service..."
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPage(1);
                    }}
                  />
                </div>

                <select
                  className="admin-filter-select"
                  value={filter}
                  onChange={(event) => {
                    setFilter(event.target.value);
                    setPage(1);
                  }}
                  aria-label="Filter inquiries by status"
                >
                  <option value="">All Statuses</option>

                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Error */}
              {error && (
                <div className="admin-error" role="alert">
                  {error}
                  <button onClick={loadDashboard}>
                    Try again
                  </button>
                </div>
              )}

              {/* Desktop table */}
              <div className="admin-table-scroll">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>CLIENT</th>
                      <th>SERVICE</th>
                      <th>DATE</th>
                      <th>STATUS</th>
                      <th>DETAILS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading ? (
                      <tr>
                        <td
                          colSpan="5"
                          className="admin-empty"
                        >
                          Loading inquiries...
                        </td>
                      </tr>
                    ) : contacts.length === 0 ? (
                      <tr>
                        <td
                          colSpan="5"
                          className="admin-empty"
                        >
                          <FaEnvelope />
                          <p>No inquiries found.</p>
                        </td>
                      </tr>
                    ) : (
                      contacts.map((contact) => (
                        <tr key={contact._id}>
                          <td>
                            <strong className="client-name">
                              {contact.name}
                            </strong>

                            <span className="client-email">
                              {contact.email}
                            </span>
                          </td>

                          <td>{contact.service}</td>

                          <td>
                            {formatDate(contact.createdAt)}
                          </td>

                          <td>
                            {renderStatusSelect(contact)}
                          </td>

                          <td>
                            {renderViewButton(contact)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile inquiry cards */}
              <div className="admin-mobile-inquiries">
                {loading ? (
                  <div className="mobile-inquiry-empty">
                    Loading inquiries...
                  </div>
                ) : contacts.length === 0 ? (
                  <div className="mobile-inquiry-empty">
                    <FaEnvelope />
                    <p>No inquiries found.</p>
                  </div>
                ) : (
                  contacts.map((contact) => (
                    <article
                      className="mobile-inquiry-card"
                      key={contact._id}
                    >
                      <div className="mobile-inquiry-top">
                        <div className="mobile-client">
                          <div className="client-avatar">
                            {contact.name
                              ?.charAt(0)
                              ?.toUpperCase() || "C"}
                          </div>

                          <div>
                            <strong>{contact.name}</strong>

                            <a href={`mailto:${contact.email}`}>
                              {contact.email}
                            </a>
                          </div>
                        </div>

                        <span
                          className={`mobile-status-dot status-dot-${contact.status
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                        />
                      </div>

                      <div className="mobile-inquiry-meta">
                        <div>
                          <span>SERVICE</span>
                          <strong>{contact.service}</strong>
                        </div>

                        <div>
                          <span>DATE</span>
                          <strong>
                            {formatDate(contact.createdAt)}
                          </strong>
                        </div>
                      </div>

                      <div className="mobile-inquiry-actions">
                        {renderStatusSelect(contact)}
                        {renderViewButton(contact)}
                      </div>
                    </article>
                  ))
                )}
              </div>

              {/* Pagination */}
              <div className="admin-pagination">
                <span>
                  Showing {contacts.length} of{" "}
                  {pagination.total} inquiries
                </span>

                <div className="pagination-actions">
                  <button
                    disabled={page <= 1 || loading}
                    onClick={() =>
                      setPage((value) => value - 1)
                    }
                  >
                    <FaArrowLeft />
                    Previous
                  </button>

                  <span>
                    {page} /{" "}
                    {Math.max(1, pagination.totalPages)}
                  </span>

                  <button
                    disabled={
                      page >= pagination.totalPages || loading
                    }
                    onClick={() =>
                      setPage((value) => value + 1)
                    }
                  >
                    Next
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            </section>

            {/* Inquiry details modal */}
            {selected && (
              <div
                className="admin-modal-overlay"
                onClick={() =>
                  !actionLoading && setSelected(null)
                }
              >
                <div
                  className="admin-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="inquiry-heading"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="modal-heading">
                    <div>
                      <span className="admin-eyebrow">
                        CLIENT MESSAGE
                      </span>

                      <h2 id="inquiry-heading">
                        Inquiry Details
                      </h2>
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

                  <div className="modal-details">
                    <div className="modal-detail">
                      <span>CLIENT NAME</span>
                      <strong>{selected.name}</strong>
                    </div>

                    <div className="modal-detail">
                      <span>EMAIL ADDRESS</span>

                      <a href={`mailto:${selected.email}`}>
                        {selected.email}
                        <FaExternalLinkAlt />
                      </a>
                    </div>

                    <div className="modal-detail">
                      <span>SERVICE REQUESTED</span>
                      <strong>{selected.service}</strong>
                    </div>

                    <div className="modal-detail">
                      <span>SUBMITTED ON</span>
                      <strong>
                        {formatDate(selected.createdAt)}
                      </strong>
                    </div>

                    <div className="modal-detail">
                      <span>MESSAGE</span>
                      <p>{selected.message}</p>
                    </div>

                    <div className="modal-detail">
                      <span>INQUIRY STATUS</span>
                      {renderStatusSelect(selected)}
                    </div>
                  </div>

                  <button
                    className="delete-inquiry-button"
                    disabled={actionLoading}
                    onClick={() =>
                      deleteInquiry(selected._id)
                    }
                  >
                    <FaTrash />
                    Delete Inquiry
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* =====================================
            APPLICATIONS SECTION
        ====================================== */}

        {activeSection === "applications" && (
          <ApplicationsPanel />
        )}

      </main>
    </div>
  );
}

export default AdminDashboard;
