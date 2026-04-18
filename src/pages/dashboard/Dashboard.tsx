
import { useState } from "react";
import users from "../../data/users.json";

export default function Dashboard() {
  const loggedUser = JSON.parse(localStorage.getItem("user") || "null");

  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<any>(null);

  if (!loggedUser) {
    return <div>Please login</div>;
  }

  // ✅ ADMIN VIEW
  if (loggedUser.userType === "admin") {
    const students = users.filter((u) => u.userType === "student");

    const filtered = students.filter((s) =>
      s.userName.toLowerCase().includes(search.toLowerCase()) ||
      s.subjects.join(",").toLowerCase().includes(search.toLowerCase())
    );

    return (
      <div className="container mt-4">
        <h3 className="fw-bold mb-3">Admin Dashboard</h3>

        {/* 🔍 Search */}
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Search by name or subject"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* 📋 Table */}
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Subjects</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={i}>
                <td>{s.userName}</td>
                <td>{s.email}</td>
                <td>{s.subjects.join(", ")}</td>
                <td>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => setSelectedUser(s)}
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 📌 Popup */}
        {selectedUser && (
          <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog">
              <div className="modal-content p-3">
                <h5>User Details</h5>

                <p><b>Name:</b> {selectedUser.userName}</p>
                <p><b>Email:</b> {selectedUser.email}</p>
                <p><b>Language:</b> {selectedUser.language}</p>
                <p><b>Address:</b> {selectedUser.address}</p>
                <p><b>Standard:</b> {selectedUser.standard}</p>
                <p><b>Subjects:</b> {selectedUser.subjects.join(", ")}</p>

                <button
                  className="btn btn-danger"
                  onClick={() => setSelectedUser(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ✅ STUDENT VIEW
  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">Student Dashboard</h3>

      <div className="card p-3">
        <p><b>Name:</b> {loggedUser.userName}</p>
        <p><b>Email:</b> {loggedUser.email}</p>
        <p><b>Language:</b> {loggedUser.language}</p>
        <p><b>Address:</b> {loggedUser.address}</p>
        <p><b>Standard:</b> {loggedUser.standard}</p>
        <p><b>Subjects:</b> {loggedUser.subjects.join(", ")}</p>
      </div>
    </div>
  );
}