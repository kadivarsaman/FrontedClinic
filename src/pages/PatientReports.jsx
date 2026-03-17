import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyReports } from '../services/api';

const PatientReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const data = await getMyReports();
      if (Array.isArray(data)) {
          setReports(data);
      } else if (data && Array.isArray(data.reports)) {
          setReports(data.reports);
      } else if (data && Array.isArray(data.data)) {
          setReports(data.data);
      } else {
          setReports([]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>My Diagnostic Reports</h2>
      
      {error && <div className="error-message" style={{marginBottom: '1rem'}}>{error}</div>}

      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        {loading ? (
          <div style={{padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)'}}>Loading your reports...</div>
        ) : (
          <div className="table-container" style={{border: 'none', borderRadius: 0}}>
            <table className="table">
              <thead>
                <tr>
                  <th>Date Issued</th>
                  <th>Primary Diagnosis</th>
                  <th>Recommended Tests</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.length === 0 ? (
                  <tr><td colSpan="4" style={{textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)'}}>No diagnostic reports found on your record.</td></tr>
                ) : (
                  reports.map(r => (
                    <tr key={r.id}>
                      <td style={{fontWeight: 600}}>{new Date(r.createdAt).toLocaleDateString()}</td>
                      <td style={{fontWeight: 500, color: 'var(--text-primary)'}}>{r.diagnosis}</td>
                      <td>
                        <span className="badge badge-info">{r.tests?.length || 0} Tests</span>
                      </td>
                      <td>
                        <button onClick={() => navigate('/patient/appointments')} className="btn btn-sm btn-gray">View in Appointments</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientReports;
