import React, { useState, useEffect } from 'react';
import { getAllApplications, updateApplicationStatus } from '../api/applicationApi';

const STATUSES = ['APPLIED', 'APTITUDE_CLEARED', 'TECHNICAL_CLEARED', 'HR_CLEARED', 'SELECTED', 'REJECTED'];

const STATUS_COLOR = {
  APPLIED: 'primary', APTITUDE_CLEARED: 'info', TECHNICAL_CLEARED: 'warning',
  HR_CLEARED: 'secondary', SELECTED: 'success', REJECTED: 'danger',
};

function AdminDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(null); // track which row is updating

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await getAllApplications();
      setApplications(res.data);
    } catch (err) {
      setError('Failed to load applications.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleStatusChange = async (appId, newStatus) => {
    setUpdating(appId);
    try {
      await updateApplicationStatus(appId, newStatus);
      // Update local state without re-fetching
      setApplications(prev =>
        prev.map(a => a.id === appId ? { ...a, status: newStatus } : a)
      );
    } catch (err) {
      alert('Failed to update status.');
    } finally {
      setUpdating(null);
    }
  };

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary" /></div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="page-title mb-0">Admin Dashboard</h2>
        <span className="badge bg-primary fs-6">{applications.length} Applications</span>
      </div>

      {applications.length === 0 ? (
        <div className="alert alert-info">No applications yet.</div>
      ) : (
        <div className="table-responsive card p-3">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Student</th>
                <th>Email</th>
                <th>CGPA</th>
                <th>Company</th>
                <th>Role</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app, i) => (
                <tr key={app.id}>
                  <td>{i + 1}</td>
                  <td>{app.student.name}</td>
                  <td>{app.student.email}</td>
                  <td>{app.student.cgpa}</td>
                  <td>{app.company.name}</td>
                  <td>{app.company.role}</td>
                  <td>
                    <span className={`badge bg-${STATUS_COLOR[app.status] || 'secondary'}`}>
                      {app.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      value={app.status}
                      disabled={updating === app.id}
                      onChange={e => handleStatusChange(app.id, e.target.value)}
                    >
                      {STATUSES.map(s => (
                        <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
                      ))}
                    </select>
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

export default AdminDashboard;
