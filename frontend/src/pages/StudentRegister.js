import React, { useState, useEffect } from 'react';
import { registerStudent, getAllStudents } from '../api/studentApi';

const initialForm = { name: '', email: '', cgpa: '', branch: '', resumeUrl: '' };

function StudentRegister() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState(null);
  const [registeredStudent, setRegisteredStudent] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [students, setStudents] = useState([]);

  // Load existing students on mount
  useEffect(() => {
    getAllStudents().then(res => setStudents(res.data)).catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);
    setRegisteredStudent(null);
    try {
      const res = await registerStudent({ ...form, cgpa: parseFloat(form.cgpa) });
      setRegisteredStudent(res.data);
      setMessage(`Registration successful!`);
      setForm(initialForm);
      // Refresh student list
      getAllStudents().then(r => setStudents(r.data)).catch(() => {});
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="row">
        {/* Registration Form */}
        <div className="col-md-6">
          <div className="card p-4 mb-4">
            <h2 className="page-title">Student Registration</h2>

            {registeredStudent && (
              <div className="alert alert-success">
                <strong>Registered successfully!</strong><br />
                Your Student ID: <span className="fs-4 fw-bold text-success">#{registeredStudent.id}</span><br />
                <small>Save this ID — you'll need it to track applications.</small>
              </div>
            )}
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input className="form-control" name="name" value={form.name}
                  onChange={handleChange} required placeholder="e.g. Rahul Sharma" />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input className="form-control" type="email" name="email" value={form.email}
                  onChange={handleChange} required placeholder="e.g. rahul@college.edu" />
              </div>
              <div className="mb-3">
                <label className="form-label">CGPA</label>
                <input className="form-control" type="number" step="0.01" min="0" max="10"
                  name="cgpa" value={form.cgpa} onChange={handleChange} required placeholder="e.g. 8.5" />
              </div>
              <div className="mb-3">
                <label className="form-label">Branch</label>
                <select className="form-select" name="branch" value={form.branch}
                  onChange={handleChange} required>
                  <option value="">Select Branch</option>
                  {['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'].map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Resume URL (optional)</label>
                <input className="form-control" name="resumeUrl" value={form.resumeUrl}
                  onChange={handleChange} placeholder="https://drive.google.com/..." />
              </div>
              <button className="btn btn-primary w-100" type="submit" disabled={loading}>
                {loading ? 'Registering...' : 'Register'}
              </button>
            </form>
          </div>
        </div>

        {/* Registered Students List */}
        <div className="col-md-6">
          <div className="card p-4">
            <h5 className="fw-bold mb-3">Registered Students ({students.length})</h5>
            {students.length === 0 ? (
              <p className="text-muted">No students registered yet.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-sm table-hover mb-0">
                  <thead className="table-light">
                    <tr><th>ID</th><th>Name</th><th>Branch</th><th>CGPA</th></tr>
                  </thead>
                  <tbody>
                    {students.map(s => (
                      <tr key={s.id}>
                        <td><span className="badge bg-primary">#{s.id}</span></td>
                        <td>{s.name}</td>
                        <td>{s.branch}</td>
                        <td>{s.cgpa}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentRegister;
