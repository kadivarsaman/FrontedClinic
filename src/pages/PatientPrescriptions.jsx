import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyPrescriptions } from '../services/api';

const PatientPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      setLoading(true);
      const data = await getMyPrescriptions();
      if (Array.isArray(data)) {
          setPrescriptions(data);
      } else if (data && Array.isArray(data.prescriptions)) {
          setPrescriptions(data.prescriptions);
      } else if (data && Array.isArray(data.data)) {
          setPrescriptions(data.data);
      } else {
          setPrescriptions([]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>My Prescriptions</h2>
      
      {error && <div className="error-message" style={{marginBottom: '1rem'}}>{error}</div>}

      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        {loading ? (
          <div style={{padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)'}}>Loading your prescriptions...</div>
        ) : (
          <div className="table-container" style={{border: 'none', borderRadius: 0}}>
            <table className="table">
              <thead>
                <tr>
                  <th>Date Issued</th>
                  <th>Doctor's Notes</th>
                  <th>Medicines Count</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {prescriptions.length === 0 ? (
                  <tr><td colSpan="4" style={{textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)'}}>No prescriptions found on your record.</td></tr>
                ) : (
                  prescriptions.map(p => (
                    <tr key={p.id}>
                      <td style={{fontWeight: 600}}>{new Date(p.createdAt).toLocaleDateString()}</td>
                      <td style={{color: 'var(--text-secondary)'}}>
                        {p.notes ? (p.notes.length > 50 ? `${p.notes.substring(0, 50)}...` : p.notes) : 'No general notes'}
                      </td>
                      <td>
                        <span className="badge badge-teal">{p.medicines?.length || 0} Meds</span>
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

export default PatientPrescriptions;
