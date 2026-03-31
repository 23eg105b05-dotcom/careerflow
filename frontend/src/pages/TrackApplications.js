import React, { useState, useEffect } from 'react';
import { getApplicationsByStudent } from '../api/applicationApi';
import { getAllStudents } from '../api/studentApi';

const STATUS_COLOR = {
  APPLIED: 'primary',
  APTITUDE_CLEARED: 'info',
  TECHNICAL_CLEARED: 'warning',
  HR_CLEARED: 'secondary',
  SELECTED: 'success',
  REJECTED: 'danger',
};

function TrackApplications() {
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // Load all students for the dropdown
  useEffect(() => {
    getAllStudents()
      .then(res => setStudents(res.data))
      .catch(() => setError('Could not load students list.'));
  }, []);

  const fetchApplications = async (e) => {
    e.preventDefault();
    if (!selectedStudentId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await getApplicationsByStudent(selectedStudentId);
      setApplications(res.data);
      setSearched(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch applications.');
    } finally {
      setLoading(false);
    }
  };

  const selectedStudent = students.find(s => s.id === parseInt(selectedStudentId));

  return (
    <div>
      <h2 className="page-title">Track My Applications</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card p-4 mb-4">
        <form onSubmit={fetchApplications} className="row g-3 align-items-end">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Select Student</label>
            <select className="form-select" value={selectedStudentId}
              onChange={e => { setSelectedStudentId(e.target.value); setSearched(false); setApplications([]); }}
              required>
              <option value="">-- Select your name --</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>
                  #{s.id} — {s.name} ({s.branch}, CGPA: {s.cgpa})
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <button className="btn btn-primary w-100" type="submit" disabled={loading || !selectedStudentId}>
              {loading ? 'Loading...' : 'Track Applications'}
            </button>
          </div>
        </form>
      </div>

      {selectedStudent && searched && (
        <div className="mb-3">
          <span className="text-muted">Showing applications for </span>
          <strong>{selectedStudent.name}</strong>
          <span className="badge bg-primary ms-2">ID #{selectedStudent.id}</span>
        </div>
      )}

      {searched && applications.length === 0 && (
        <div className="alert alert-info">No applications found. Go to "Eligible Companies" to apply.</div>
      )}

      {applications.length > 0 && (
        <div className="table-responsive card p-3">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Company</th>
                <th>Role</th>
                <th>Min CGPA</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app, i) => (
                <tr key={app.id}>
                  <td>{i + 1}</td>
                  <td><strong>{app.company.name}</strong></td>
                  <td>{app.company.role}</td>
                  <td>{app.company.minCgpa}</td>
                  <td>
                    <span className={`badge bg-${STATUS_COLOR[app.status] || 'secondary'}`}>
                      {app.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TrackApplications;
