import React, { useState } from 'react';
import { addCompany } from '../api/companyApi';

const BRANCHES = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];
const initialForm = { name: '', role: '', minCgpa: '', eligibleBranches: [] };

function AddCompany() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBranchToggle = (branch) => {
    const updated = form.eligibleBranches.includes(branch)
      ? form.eligibleBranches.filter(b => b !== branch)
      : [...form.eligibleBranches, branch];
    setForm({ ...form, eligibleBranches: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.eligibleBranches.length === 0) {
      setError('Select at least one eligible branch.');
      return;
    }
    setLoading(true);
    setMessage(null);
    setError(null);
    try {
      const payload = {
        ...form,
        minCgpa: parseFloat(form.minCgpa),
        eligibleBranches: form.eligibleBranches.join(','),
      };
      const res = await addCompany(payload);
      setMessage(`Company "${res.data.name}" added successfully! ID: ${res.data.id}`);
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add company.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-4">
          <h2 className="page-title">Add Company (Admin)</h2>

          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Company Name</label>
              <input className="form-control" name="name" value={form.name}
                onChange={handleChange} required placeholder="e.g. Google" />
            </div>
            <div className="mb-3">
              <label className="form-label">Role / Position</label>
              <input className="form-control" name="role" value={form.role}
                onChange={handleChange} required placeholder="e.g. Software Engineer" />
            </div>
            <div className="mb-3">
              <label className="form-label">Minimum CGPA</label>
              <input className="form-control" type="number" step="0.01" min="0" max="10"
                name="minCgpa" value={form.minCgpa} onChange={handleChange} required placeholder="e.g. 7.5" />
            </div>
            <div className="mb-3">
              <label className="form-label">Eligible Branches</label>
              <div className="d-flex flex-wrap gap-2">
                {BRANCHES.map(b => (
                  <button type="button" key={b}
                    className={`btn btn-sm ${form.eligibleBranches.includes(b) ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => handleBranchToggle(b)}>
                    {b}
                  </button>
                ))}
              </div>
              <small className="text-muted">Selected: {form.eligibleBranches.join(', ') || 'None'}</small>
            </div>
            <button className="btn btn-success w-100" type="submit" disabled={loading}>
              {loading ? 'Adding...' : 'Add Company'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddCompany;
