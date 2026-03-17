import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDoctorQueue } from '../services/api';

const DoctorDashboard = () => {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchQueue();
  }, []);



  const fetchQueue = async () => {
    try {
      setLoading(true);
      const data = await getDoctorQueue();
      if (Array.isArray(data)) {
          setQueue(data);
      } else if (data && Array.isArray(data.queue)) {
          setQueue(data.queue);
      } else if (data && Array.isArray(data.data)) {
          setQueue(data.data);
      } else {
          setQueue([]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddRecord = (appointmentId, patientName) => {
    navigate(`/doctor/record/${appointmentId}`, { state: { patientName } });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ color: 'var(--primary-color)', margin: 0 }}>Today's Appointments</h2>
        <button className="btn btn-gray" onClick={fetchQueue}>Refresh List</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        {loading ? (
          <div style={{padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)'}}>Loading today's patients...</div>
        ) : (
          <div className="table-container" style={{border: 'none', borderRadius: 0}}>
            <table className="table">
              <thead>
                <tr>
                  <th>Token No.</th>
                  <th>Patient Name</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {queue.length === 0 ? (
                  <tr><td colSpan="4" style={{textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)'}}>No patients assigned to you today.</td></tr>
                ) : (
                  queue.map(entry => (
                    <tr key={entry.id}>
                      <td style={{fontWeight: 700, color: 'var(--text-primary)', fontSize: '1.125rem'}}>#{entry.tokenNumber}</td>
                      <td style={{fontWeight: 500}}>{entry.patientName}</td>
                      <td>
                        <span className={`badge ${
                           entry.status === 'in_progress' ? 'badge-blue' : 
                           entry.status === 'done' ? 'badge-green' : 'badge-gray'
                        }`}>
                          {entry.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td>
                        {entry.status === 'in_progress' ? (
                          <button 
                            className="btn btn-sm btn-primary" 
                            onClick={() => handleAddRecord(entry.appointmentId, entry.patientName)}
                          >
                            Add Prescription/Report
                          </button>
                        ) : (
                          <span style={{color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500}}>
                            {entry.status === 'done' ? 'Completed' : 'Waiting for Receptionist'}
                          </span>
                        )}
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

export default DoctorDashboard;
