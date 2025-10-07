import React, { useEffect, useState } from "react";
import API from "../services/api";

const AdminDashboard = () => {
  const [apps, setApps] = useState([]);

  const fetchApps = async () => {
    const res = await API.get("/applications");
    setApps(res.data);
  };

  const updateStatus = async (id, status) => {
    await API.put(`/applications/${id}`, { status });
    fetchApps();
  };

  useEffect(() => { fetchApps(); }, []);

  return (
    <div>
      <h3>Admin Dashboard</h3>
      <table className="table table-striped">
        <thead>
          <tr><th>Student</th><th>School</th><th>Course</th><th>Amount</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {apps.map((a) => (
            <tr key={a._id}>
              <td>{a.name}</td>
              <td>{a.school}</td>
              <td>{a.course}</td>
              <td>{a.requestedAmount}</td>
              <td>{a.status}</td>
              <td>
                <button className="btn btn-success btn-sm me-2" onClick={() => updateStatus(a._id, "approved")}>Approve</button>
                <button className="btn btn-danger btn-sm" onClick={() => updateStatus(a._id, "rejected")}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
