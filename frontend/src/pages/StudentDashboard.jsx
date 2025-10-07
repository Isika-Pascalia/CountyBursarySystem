import React, { useState, useEffect } from "react";
import API from "../services/api";

const StudentDashboard = () => {
  const [form, setForm] = useState({ name: "", school: "", course: "", requestedAmount: "" });
  const [applications, setApplications] = useState([]);
  const [documents, setDocuments] = useState([]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setDocuments([...e.target.files]);

  const submitApplication = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    documents.forEach((doc) => data.append("documents", doc));
    await API.post("/applications", data);
    alert("Application submitted!");
    fetchApplications();
  };

  const fetchApplications = async () => {
    const res = await API.get("/applications");
    setApplications(res.data);
  };

  useEffect(() => { fetchApplications(); }, []);

  return (
    <div>
      <h3>Submit Bursary Application</h3>
      <form onSubmit={submitApplication} encType="multipart/form-data">
        <input name="name" placeholder="Full Name" className="form-control mb-2" onChange={handleChange} required />
        <input name="school" placeholder="School" className="form-control mb-2" onChange={handleChange} required />
        <input name="course" placeholder="Course" className="form-control mb-2" onChange={handleChange} required />
        <input name="requestedAmount" type="number" placeholder="Requested Amount" className="form-control mb-2" onChange={handleChange} required />
        <input type="file" multiple className="form-control mb-2" onChange={handleFileChange} />
        <button className="btn btn-primary w-100">Submit</button>
      </form>

      <hr />
      <h4>My Applications</h4>
      <table className="table table-bordered">
        <thead><tr><th>School</th><th>Course</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>
          {applications.map(a => (
            <tr key={a._id}>
              <td>{a.school}</td>
              <td>{a.course}</td>
              <td>{a.requestedAmount}</td>
              <td>{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentDashboard;
