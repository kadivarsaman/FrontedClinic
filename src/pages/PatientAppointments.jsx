import React, { useState, useEffect } from 'react';
import { getMyAppointments, getAppointmentDetails } from '../services/api';

const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Detail view
  const [selectedDetails, setSelectedDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await getMyAppointments();
      if (Array.isArray(data)) {
          setAppointments(data);
      } else if (data && Array.isArray(data.appointments)) {
          setAppointments(data.appointments);
      } else if (data && Array.isArray(data.data)) {
          setAppointments(data.data);
      } else {
          setAppointments([]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const viewDetails = async (id) => {
    setSelectedDetails(null);
    setDetailsLoading(true);
    try {
      const data = await getAppointmentDetails(id);
      setSelectedDetails(data);
    } catch (err) {
      alert(`Error fetching details: ${err.message}`);
    } finally {
      setDetailsLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>My Appointments</h2>
      
      {error && <div className="error-message" style={{marginBottom: '1rem'}}>{error}</div>}

      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        {loading ? (
          <div style={{padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)'}}>Loading appointments...</div>
        ) : (
          <div className="table-container" style={{border: 'none', borderRadius: 0}}>
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Queue Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 ? (
                  <tr><td colSpan="4" style={{textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)'}}>You have no booked appointments.</td></tr>
                ) : (
                  appointments.map(app => (
                    <tr key={app.id}>
                      <td style={{fontWeight: 600}}>{app.date}</td>
                      <td>{app.timeSlot}</td>
                      <td>
                        {app.queue ? (
                          <span className={`badge ${
                            app.queue.status === 'done' ? 'badge-green' : 
                            app.queue.status === 'in_progress' ? 'badge-blue' : 'badge-yellow'
                          }`}>
                            Token #{app.queue.tokenNumber} &bull; {app.queue.status.replace('_', ' ').toUpperCase()}
                          </span>
                        ) : (
                          <span className="badge badge-gray">Not Queued Yet</span>
                        )}
                      </td>
                      <td>
                        <button onClick={() => viewDetails(app.id)} className="btn btn-sm btn-primary">View Documents</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {detailsLoading && (
        <div style={{marginTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)'}}>Loading Document Details...</div>
      )}

      {selectedDetails && (
        <div className="card" style={{ marginTop: '2rem', borderTop: '4px solid var(--primary-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
            <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>Records for {selectedDetails.date} ({selectedDetails.timeSlot})</h3>
            <button className="btn btn-sm btn-gray" onClick={() => setSelectedDetails(null)}>Close Viewer</button>
          </div>
          
          <div className="grid grid-cols-2">
            <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>Prescription</h4>
              {selectedDetails.prescription ? (
                <div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Doctor's Advice</strong>
                    <div style={{ padding: '0.75rem', background: 'white', border: '1px solid var(--border-color)', borderRadius: '0.25rem' }}>
                      {selectedDetails.prescription.notes || 'No general notes provided.'}
                    </div>
                  </div>
                  <strong style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Prescribed Medicines</strong>
                  {selectedDetails.prescription.medicines?.length > 0 ? (
                    <table className="table" style={{ background: 'white', fontSize: '0.875rem' }}>
                      <thead style={{ background: '#f1f5f9' }}>
                        <tr><th>Name</th><th>Dosage</th><th>Duration</th></tr>
                      </thead>
                      <tbody>
                        {selectedDetails.prescription.medicines.map(m => (
                          <tr key={m.id}>
                            <td style={{fontWeight: 500}}>{m.name}</td>
                            <td>{m.dosage}</td>
                            <td>{m.duration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : <p style={{ color: 'var(--text-secondary)' }}>No medicines listed.</p>}
                </div>
              ) : <p style={{ color: 'var(--text-secondary)' }}>No prescription found for this appointment.</p>}
            </div>

            <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--primary-color)' }}>Diagnostic Report</h4>
              {selectedDetails.report ? (
                <div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Diagnosis</strong>
                    <div style={{ padding: '0.75rem', background: 'white', border: '1px solid var(--border-color)', borderRadius: '0.25rem', fontWeight: 500 }}>
                      {selectedDetails.report.diagnosis}
                    </div>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Remarks</strong>
                    <div style={{ padding: '0.75rem', background: 'white', border: '1px solid var(--border-color)', borderRadius: '0.25rem' }}>
                      {selectedDetails.report.remarks || 'None'}
                    </div>
                  </div>
                  <strong style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Recommended Tests</strong>
                  {selectedDetails.report.tests?.length > 0 ? (
                    <ul style={{ paddingLeft: '1.5rem', background: 'white', margin: 0, padding: '1rem 1rem 1rem 2rem', border: '1px solid var(--border-color)', borderRadius: '0.25rem' }}>
                      {selectedDetails.report.tests.map((t, i) => (
                        <li key={i} style={{marginBottom: '0.25rem'}}>{t}</li>
                      ))}
                    </ul>
                  ) : <p style={{ color: 'var(--text-secondary)' }}>No tests recommended.</p>}
                </div>
              ) : <p style={{ color: 'var(--text-secondary)' }}>No report found for this appointment.</p>}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PatientAppointments;
