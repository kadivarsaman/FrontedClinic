import React, { useState, useEffect } from 'react';
import { getClinicInfo, getMyAppointments } from '../services/api';

const PatientDashboardHome = () => {
  const [clinic, setClinic] = useState(null);
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [clinicData, appointmentsData] = await Promise.all([
        getClinicInfo(),
        getMyAppointments()
      ]);
      setClinic(clinicData);
      
      let apps = [];
      if (Array.isArray(appointmentsData)) {
          apps = appointmentsData;
      } else if (appointmentsData && Array.isArray(appointmentsData.appointments)) {
          apps = appointmentsData.appointments;
      } else if (appointmentsData && Array.isArray(appointmentsData.data)) {
          apps = appointmentsData.data;
      }
      
      // Show only the 3 most recent appointments
      setRecentAppointments(apps.slice(0, 3));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{padding: '2rem', textAlign: 'center'}}>Loading Patient Dashboard...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Welcome to your Patient Dashboard</h2>
      
      {clinic && (
        <div className="card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
          <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Your Registered Clinic</h3>
          <div className="grid grid-cols-2">
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Clinic Name</p>
              <p style={{ fontWeight: 600 }}>{clinic.name}</p>
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Clinic Contact / Address</p>
              <p style={{ fontWeight: 500 }}>{clinic.address}</p>
            </div>
          </div>
        </div>
      )}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem' }}>Recent Appointments</h3>
        </div>
        
        <div className="table-container" style={{ border: 'none', borderRadius: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.length === 0 ? (
                <tr><td colSpan="3" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>No recent appointments.</td></tr>
              ) : (
                recentAppointments.map(app => (
                  <tr key={app.id}>
                    <td style={{ fontWeight: 600 }}>{app.date}</td>
                    <td>{app.timeSlot}</td>
                    <td>
                      {app.queue ? (
                        <span className={`badge ${app.queue.status === 'done' ? 'badge-green' : 'badge-blue'}`}>
                          {app.queue.status.replace('_', ' ').toUpperCase()}
                        </span>
                      ) : <span className="badge badge-gray">PENDING</span>}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboardHome;
