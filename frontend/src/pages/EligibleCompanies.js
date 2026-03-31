import React, { useState, useEffect } from 'react';
import { getEligibleCompanies } from '../api/companyApi';
import { getAllStudents } from '../api/studentApi';
import { applyToCompany } from '../api/applicationApi';

function EligibleCompanies() {
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [companies, setCompanies] = useState([]);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [applying, setApplying] = useState(null);

  // Load students for dropdown
  useEffect(() => {
    getAllStudents().then(res => setStudents(res.data)).catch(() => {});
  }, []);

  const selectedStudent = students.find(s => s.id === parseInt(selectedStudentId));

  const fetchEligible = async (e) => {
    e.preventDefault();
    if (!selectedStudent) return;
    setLoading(true);
    setMessage(null);
    setError(null);
    setCompanies([]);
    try {
      const res = await getEligibleCompanies(selectedStudent.cgpa, selectedStudent.branch);
      setCompanies(res.data);
      if (res.data.length === 0) setMessage('No eligible companies found for your profile.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch companies.');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (companyId, companyName) => {
    if (!selectedStudentId) { setError('Please select a student first.'); return; }
    setError(null);
    setMessage(null);
    setApplying(companyId);
    try {
      await applyToCompany({ studentId: parseInt(selectedStudentId), companyId });
      setMessage(`Applied to ${companyName} successfully!`);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Application failed.');
    } finally {
      setApplying(null);
    }
  };

  return (
    <div>
      <h2 className="page-title">Eligible Companies</h2>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card p-4 mb-4">
        <form onSubmit={fetchEligible} className="row g-3 align-items-end">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Select Student</label>
            <select className="form-select" value={selectedStudentId}
              onChange={e => { setSelectedStudentId(e.target.value); setCompanies([]); setMessage(null); }}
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
              {loading ? 'Searching...' : 'Find Eligible Companies'}
            </button>
          </div>
        </form>

        {selectedStudent && (
          <div className="mt-3 p-2 bg-light rounded">
            <small className="text-muted">
              Searching for: <strong>{selectedStudent.name}</strong> |
              Branch: <strong>{selectedStudent.branch}</strong> |
              CGPA: <strong>{selectedStudent.cgpa}</strong>
            </small>
          </div>
        )}
      </div>

      {companies.length > 0 && (
        <div className="row">
          {companies.map(c => (
            <div className="col-md-4 mb-3" key={c.id}>
              <div className="card p-3 h-100">
                <h5 className="fw-bold">{c.name}</h5>
                <p className="mb-1 text-muted">Role: {c.role}</p>
                <p className="mb-1">Min CGPA: <strong>{c.minCgpa}</strong></p>
                <p className="mb-3">Branches: <span className="text-primary">{c.eligibleBranches}</span></p>
                <button
                  className="btn btn-success btn-sm mt-auto"
                  disabled={applying === c.id}
                  onClick={() => handleApply(c.id, c.name)}>
                  {applying === c.id ? 'Applying...' : 'Apply Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EligibleCompanies;
