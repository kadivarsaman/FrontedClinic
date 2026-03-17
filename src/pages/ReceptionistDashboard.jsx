import React, { useState, useEffect } from 'react';
import { getDailyQueue, updateQueueStatus } from '../services/api';

const ReceptionistDashboard = () => {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchQueue(date);
  }, [date]);

  const fetchQueue = async (selectedDate) => {
    try {
      setLoading(true);
      setError('');
      const data = await getDailyQueue(selectedDate);
      
      if (Array.isArray(data)) {
          setQueue(data);
      } else if (data && Array.isArray(data.queue)) {
          setQueue(data.queue);
      } else if (data && Array.isArray(data.data)) {
          setQueue(data.data);
      } else {
          setQueue([]);
          console.error("Unexpected daily queue API format:", data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateQueueStatus(id, newStatus);
      fetchQueue(date);
    } catch (err) {
      alert(`Failed to update status: ${err.message}`);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ color: 'var(--primary-color)', margin: 0 }}>Daily Queue Management</h2>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'white', padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
          <label className="form-label" style={{ margin: 0, fontWeight: 600 }}>Date:</label>
          <input 
            type="date" 
            className="form-input" 
            style={{ width: 'auto', border: 'none', padding: '0.25rem', outline: 'none', boxShadow: 'none', background: 'transparent' }}
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
          />
        </div>
      </div>
      
      {error && <div className="error-message" style={{marginBottom: '1rem'}}>{error}</div>}

      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        {loading ? (
          <div style={{padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)'}}>Loading queue data...</div>
        ) : (
          <div className="table-container" style={{border: 'none', borderRadius: 0}}>
            <table className="table">
              <thead>
                <tr>
                  <th>Token No.</th>
                  <th>Patient Name</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {queue.length === 0 ? (
                  <tr><td colSpan="5" style={{textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)'}}>No queue entries found for {date}.</td></tr>
                ) : (
                  queue.map(entry => (
                    <tr key={entry.id}>
                      <td style={{fontWeight: 700, color: 'var(--text-primary)', fontSize: '1.125rem'}}>#{entry.tokenNumber}</td>
                      <td style={{fontWeight: 500}}>{entry.appointment?.patient?.name || 'Unknown Patient'}</td>
                      <td style={{color: 'var(--text-secondary)'}}>{entry.appointment?.timeSlot || 'N/A'}</td>
                      <td>
                        <span className={`badge ${
                          entry.status === 'waiting' ? 'badge-yellow' : 
                          entry.status === 'in_progress' ? 'badge-blue' : 
                          entry.status === 'done' ? 'badge-green' : 'badge-red'
                        }`}>
                          {entry.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          {entry.status === 'waiting' && (
                            <>
                              <button onClick={() => handleStatusChange(entry.id, 'in_progress')} className="btn btn-sm btn-primary">Start</button>
                              <button onClick={() => handleStatusChange(entry.id, 'skipped')} className="btn btn-sm btn-danger">Skip</button>
                            </>
                          )}
                          {entry.status === 'in_progress' && (
                            <button onClick={() => handleStatusChange(entry.id, 'done')} className="btn btn-sm btn-success">Complete</button>
                          )}
                          {(entry.status === 'done' || entry.status === 'skipped') && (
                            <span style={{color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500}}>No action required</span>
                          )}
                        </div>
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

export default ReceptionistDashboard;
