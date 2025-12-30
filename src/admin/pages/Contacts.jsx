import { useState, useEffect } from "react";
import Dialog from "../../components/Common/Dialog";
import { getAllContacts, updateContactStatus } from "../services/contactsApi";

// Map backend status to frontend display
const mapStatusToDisplay = (status) => {
  const statusMap = {
    new: "New",
    in_progress: "In Review",
    resolved: "Closed",
    closed: "Closed",
  };
  return statusMap[status] || status;
};

// Map frontend status to backend status
const mapDisplayToStatus = (displayStatus) => {
  const statusMap = {
    "New": "new",
    "In Review": "in_progress",
    "Closed": "resolved",
  };
  return statusMap[displayStatus] || displayStatus.toLowerCase();
};

export default function Contacts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedContact, setSelectedContact] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [contactList, setContactList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllContacts();
      setContactList(response.data || []);
    } catch (err) {
      console.error("Error fetching contacts:", err);
      setError(err.response?.data?.error || "Failed to fetch contacts");
    } finally {
      setLoading(false);
    }
  };

  // Calculate stats
  const totalContacts = contactList.length;
  const pendingContacts = contactList.filter((c) => c.status === "new" || c.status === "New").length;
  const resolvedContacts = contactList.filter((c) => c.status === "resolved" || c.status === "closed" || c.status === "Closed").length;

  // Filter contacts
  const filteredContacts = contactList.filter((contact) => {
    const matchesSearch =
      (contact.fullName || contact.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (contact.email || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || 
      mapStatusToDisplay(contact.status) === statusFilter ||
      contact.status === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const handleView = (contact) => {
    setSelectedContact(contact);
    setShowModal(true);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const backendStatus = mapDisplayToStatus(newStatus);
      await updateContactStatus(id, backendStatus);
      // Refresh contacts
      await fetchContacts();
      // Update selected contact if it's the one being changed
      if (selectedContact && selectedContact._id === id) {
        const updated = contactList.find((c) => c._id === id);
        if (updated) {
          setSelectedContact({ ...updated, status: backendStatus });
        }
      }
    } catch (err) {
      console.error("Error updating contact status:", err);
      alert(err.response?.data?.error || "Failed to update contact status");
    }
  };

  const getStatusBadgeClass = (status) => {
    if (status === "Pending" || status === "New") {
      return "badge bg-warning text-dark";
    }
    if (status === "Resolved" || status === "Closed") {
      return "badge bg-success text-dark";
    }
    return "badge bg-secondary text-dark";
  };

  return (
    <>
      <style>{`
        .contact-card {
          transition: box-shadow 0.2s ease;
        }
        .contact-card:hover {
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>
      <div className="p-4">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fs-2 fw-bold mb-1">Contacts</h1>
            <p className="text-muted mb-0">Manage parent inquiries and follow-ups</p>
          </div>
          <button 
            className="btn btn-outline-secondary"
            onClick={fetchContacts}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Refresh
          </button>
        </div>

        {/* Stats Row - Clickable */}
        <div className="row row-cols-1 row-cols-md-3 g-3 mb-4">
          <div className="col">
            <div 
              className="card border h-100"
              style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0.5rem 1rem rgba(0, 0, 0, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.transform = '';
              }}
              onClick={() => setStatusFilter("all")}
            >
              <div className="card-body p-3">
                <div className="fs-4 fw-bold">{totalContacts}</div>
                <div className="fs-6 text-muted">Total Contacts</div>
              </div>
            </div>
          </div>
          <div className="col">
            <div 
              className="card border h-100"
              style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0.5rem 1rem rgba(0, 0, 0, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.transform = '';
              }}
              onClick={() => setStatusFilter("New")}
            >
              <div className="card-body p-3">
                <div className="fs-4 fw-bold text-warning">{pendingContacts}</div>
                <div className="fs-6 text-muted">Pending</div>
              </div>
            </div>
          </div>
          <div className="col">
            <div 
              className="card border h-100"
              style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0.5rem 1rem rgba(0, 0, 0, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.transform = '';
              }}
              onClick={() => setStatusFilter("Closed")}
            >
              <div className="card-body p-3">
                <div className="fs-4 fw-bold text-success">{resolvedContacts}</div>
                <div className="fs-6 text-muted">Resolved</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="d-flex align-items-center gap-3 flex-wrap mb-4">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex-shrink-0">
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="New">New</option>
              <option value="In Review">In Review</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
            <button className="btn btn-sm btn-outline-danger ms-3" onClick={fetchContacts}>
              Retry
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {/* Contact Cards Grid */}
        {!loading && !error && (
          <>
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
              {filteredContacts.map((contact) => (
                <div key={contact._id} className="col">
                  <div className="card border contact-card position-relative">
                    <div className={getStatusBadgeClass(mapStatusToDisplay(contact.status)) + " position-absolute top-0 end-0 m-3"}>
                      {mapStatusToDisplay(contact.status)}
                    </div>
                    <div className="card-body p-4">
                      <h5 className="fs-5 fw-bold mb-3">{contact.fullName || contact.name}</h5>
                      
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <i className="bi bi-envelope fs-6 text-muted"></i>
                        <span className="fs-6 text-muted">{contact.email}</span>
                      </div>
                      
                      {contact.phone && (
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-telephone fs-6 text-muted"></i>
                          <span className="fs-6 text-muted">{contact.phone}</span>
                        </div>
                      )}
                      
                      <div className="d-flex align-items-center gap-2 mb-3">
                        <i className="bi bi-chat-left-text fs-6 text-muted"></i>
                        <span className="fs-6 text-muted">{contact.subject}</span>
                      </div>
                      
                      <div className="d-flex gap-2 mt-3">
                        <button
                          className="btn btn-outline-primary btn-sm flex-grow-1"
                          onClick={() => handleView(contact)}
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredContacts.length === 0 && (
              <div className="text-center py-5">
                <i className="bi bi-inbox fs-1 text-muted mb-3"></i>
                <p className="text-muted">No contacts found matching your criteria.</p>
              </div>
            )}
          </>
        )}

        {/* Detail View Dialog */}
        <Dialog
          isOpen={showModal && selectedContact !== null}
          onClose={() => setShowModal(false)}
          title="Contact Details"
          size="lg"
        >
          <div className="mb-3">
            <div className="fs-6 fw-medium mb-1">Name</div>
            <div className="text-muted">{selectedContact?.fullName || selectedContact?.name}</div>
          </div>
          <div className="mb-3">
            <div className="fs-6 fw-medium mb-1">Email</div>
            <div className="text-muted">{selectedContact?.email}</div>
          </div>
          {selectedContact?.phone && (
            <div className="mb-3">
              <div className="fs-6 fw-medium mb-1">Phone</div>
              <div className="text-muted">{selectedContact.phone}</div>
            </div>
          )}
          <div className="mb-3">
            <div className="fs-6 fw-medium mb-1">Subject</div>
            <div className="text-muted">{selectedContact?.subject}</div>
          </div>
          <div className="mb-3">
            <div className="fs-6 fw-medium mb-1">Message</div>
            <div className="text-muted">{selectedContact?.message}</div>
          </div>
          <div className="mb-3">
            <div className="fs-6 fw-medium mb-1">Status</div>
            <select
              className="form-select"
              value={mapStatusToDisplay(selectedContact?.status)}
              onChange={(e) => handleStatusChange(selectedContact?._id, e.target.value)}
            >
              <option value="New">New</option>
              <option value="In Review">In Review</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          <div className="mb-3">
            <div className="fs-6 fw-medium mb-1">Received</div>
            <div className="text-muted">
              {selectedContact?.createdAt 
                ? new Date(selectedContact.createdAt).toLocaleDateString("en-US", { 
                    month: "short", 
                    day: "numeric", 
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  })
                : selectedContact?.receivedAt}
            </div>
          </div>
          <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid #dee2e6", display: "flex", justifyContent: "flex-end" }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
          </div>
        </Dialog>
      </div>
    </>
  );
}
