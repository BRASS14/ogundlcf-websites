import React, { useEffect, useState } from "react";
import api from "../../services/api";
import "./ManageRegistrations.css";

export default function ManageRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");

  const loadRegistrations = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/api/admin/registrations");
      setRegistrations(
        response.data?.registrations?.data || response.data?.registrations || []
      );
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load registrations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadRegistrations(); }, []);

  const filtered = registrations.filter((item) => {
    const term = search.trim().toLowerCase();
    if (!term) return true;
    return [
      item.name,
      item.email,
      item.phone_number,
      item.registration_reference,
      item.ppa,
      item.local_government_deployed_to,
    ].some((value) => String(value || "").toLowerCase().includes(term));
  });

  const deleteRegistration = async (item) => {
    if (!window.confirm(`Delete the registration for ${item.name}?`)) return;
    try {
      await api.delete(`/api/admin/registrations/${item.id}`);
      if (selected?.id === item.id) setSelected(null);
      await loadRegistrations();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete registration.");
    }
  };

  const downloadCsv = () => {
    const columns = [
      ["Registration reference", "registration_reference"],
      ["Name", "name"],
      ["Date of birth", "date_of_birth"],
      ["Email", "email"],
      ["Phone", "phone_number"],
      ["Gender", "gender"],
      ["Denomination", "denomination"],
      ["Batch", "batch"],
      ["Year", "year"],
      ["Stream", "stream"],
      ["PPA", "ppa"],
      ["LGA deployed to", "local_government_deployed_to"],
      ["State of origin", "state_of_origin"],
      ["Course of study", "course_of_study"],
      ["Residential address", "residential_address"],
      ["Additional information", "additional_information"],
    ];
    const escape = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
    const rows = [
      columns.map(([heading]) => escape(heading)).join(","),
      ...filtered.map((item) => columns.map(([, key]) => escape(item[key])).join(",")),
    ];
    const blob = new Blob([rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "dlcf-registrations.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="manage-registrations">
      <header className="manage-registrations-header">
        <div>
          <h1>Manage Registrations</h1>
          <p>View, search and export submitted corps members' registrations.</p>
        </div>
        <button type="button" onClick={downloadCsv} disabled={!filtered.length}>
          Export CSV
        </button>
      </header>

      <div className="registration-toolbar">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search name, email, phone, reference, PPA or LGA"
          aria-label="Search registrations"
        />
        <button type="button" className="registration-refresh" onClick={loadRegistrations}>
          Refresh
        </button>
      </div>

      {error && <p className="registration-admin-error" role="alert">{error}</p>}
      {loading ? <p>Loading registrations...</p> : (
        <>
          <p className="registration-count">{filtered.length} registration(s)</p>
          <div className="registration-table-wrap">
            <table className="registration-table">
              <thead>
                <tr>
                  <th>Reference</th><th>Name</th><th>Email</th><th>Phone</th>
                  <th>Batch / Year / Stream</th><th>PPA</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td>{item.registration_reference}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone_number}</td>
                    <td>{item.batch} / {item.year} / {item.stream}</td>
                    <td>{item.ppa}</td>
                    <td className="registration-actions">
                      <button type="button" onClick={() => setSelected(item)}>View</button>
                      <button type="button" className="registration-delete" onClick={() => deleteRegistration(item)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {!filtered.length && (
                  <tr><td colSpan="7">No registrations found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {selected && (
        <div className="registration-detail-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <section
            className="registration-detail"
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="registration-detail-close" type="button" onClick={() => setSelected(null)}>×</button>
            <h2 id="registration-detail-title">Registration Details</h2>
            <p><strong>Reference:</strong> {selected.registration_reference}</p>
            {[
              ["Full name", "name"], ["Date of birth", "date_of_birth"],
              ["Email address", "email"], ["Phone number", "phone_number"],
              ["Gender", "gender"], ["Denomination", "denomination"],
              ["Batch", "batch"], ["Year", "year"], ["Stream", "stream"],
              ["PPA", "ppa"], ["Local government deployed to", "local_government_deployed_to"],
              ["State of origin", "state_of_origin"], ["Course of study", "course_of_study"],
              ["Residential address", "residential_address"],
              ["Additional information", "additional_information"],
            ].map(([label, key]) => (
              <p key={key}><strong>{label}:</strong> {selected[key] || "Not provided"}</p>
            ))}
            <button type="button" onClick={() => setSelected(null)}>Close</button>
          </section>
        </div>
      )}
    </main>
  );
}
