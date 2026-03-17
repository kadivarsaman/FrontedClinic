import React, { useState, useEffect } from 'react';
import { getClinicInfo, getUsers, createUser } from '../services/api';

const AdminDashboard = () => {
  const [clinic, setClinic] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'patient',
    phone: '',
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [clinicData, usersData] = await Promise.all([
        getClinicInfo(),
        getUsers()
      ]);
      setClinic(clinicData);
      
      // Handle different API wrapper return formats
      // Sometimes APIs return { users: [...] } instead of directly [...]
      if (Array.isArray(usersData)) {
          setUsers(usersData);
      } else if (usersData && Array.isArray(usersData.users)) {
          setUsers(usersData.users);
      } else if (usersData && Array.isArray(usersData.data)) {
          setUsers(usersData.data);
      } else {
          setUsers([]);
          console.error("Unexpected users API format:", usersData);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    setIsSubmitting(true);
    
    try {
      await createUser(formData);
      setFormSuccess('User created successfully');
      setFormData({
        name: '', email: '', password: '', role: 'patient', phone: '',
      });
      fetchData(); // Refresh list automatically
      setTimeout(() => setFormSuccess(''), 3000);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div style={{padding: '2rem', textAlign: 'center'}}>Loading Admin Dashboard...</div>;
  if (error) return <div className="error-message">Error: {error}</div>;

  const doctorCount = users.filter(u => u.role === 'doctor').length;
  const receptionistCount = users.filter(u => u.role === 'receptionist').length;
  const patientCount = users.filter(u => u.role === 'patient').length;

  return (
    <div>
      {/* Clinic Info Cards matching the exact video style */}
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Clinic Dashboard</h2>
      
      {clinic && (
        <div className="grid grid-cols-4" style={{ marginBottom: '2rem' }}>
          <div className="stat-card">
            <span className="stat-title">Clinic Details</span>
            <div style={{marginTop: '0.25rem'}}>
              <div style={{fontWeight: 600, color: 'var(--text-primary)'}}>{clinic.name}</div>
              <div style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>{clinic.code}</div>
              <div style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>{clinic.address}</div>
            </div>
          </div>
          <div className="stat-card" style={{borderLeftColor: 'var(--info)'}}>
            <span className="stat-title">Total Doctors</span>
            <span className="stat-value">{doctorCount}</span>
          </div>
          <div className="stat-card" style={{borderLeftColor: 'var(--warning)'}}>
            <span className="stat-title">Total Receptionists</span>
            <span className="stat-value">{receptionistCount}</span>
          </div>
          <div className="stat-card" style={{borderLeftColor: 'var(--success)'}}>
            <span className="stat-title">Total Patients</span>
            <span className="stat-value">{patientCount}</span>
          </div>
        </div>
      )}

      {/* Inline Create User Form */}
      <div className="card">
        <h3 className="card-title" style={{fontSize: '1.125rem', marginBottom: '1rem'}}>Add New User</h3>
        {formError && <div className="error-message" style={{marginBottom: '1rem'}}>{formError}</div>}
        {formSuccess && <div style={{color: 'var(--success)', marginBottom: '1rem', fontWeight: 500}}>{formSuccess}</div>}
        
        <form onSubmit={handleCreateUser} className="form-row">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" name="name" className="form-input" value={formData.name} onChange={handleInputChange} required placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" name="email" className="form-input" value={formData.email} onChange={handleInputChange} required placeholder="john@example.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-input" value={formData.password} onChange={handleInputChange} required placeholder="Password" />
          </div>
          <div className="form-group" style={{minWidth: '150px'}}>
            <label className="form-label">Role</label>
            <select name="role" className="form-select" value={formData.role} onChange={handleInputChange}>
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="form-group" style={{minWidth: '150px'}}>
            <label className="form-label">Phone</label>
            <input type="text" name="phone" className="form-input" value={formData.phone} onChange={handleInputChange} placeholder="1234567890" />
          </div>
          <div className="form-group" style={{flex: '0 0 auto'}}>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{height: '42px'}}>
              {isSubmitting ? 'Adding...' : 'Add User'}
            </button>
          </div>
        </form>
      </div>

      {/* Users Table */}
      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        <div style={{padding: '1.5rem', borderBottom: '1px solid var(--border-color)'}}>
          <h3 style={{fontSize: '1.125rem', color: 'var(--text-primary)', margin: 0}}>Clinic Users Roster</h3>
        </div>
        <div className="table-container" style={{border: 'none', borderRadius: 0}}>
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Phone</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td style={{fontWeight: 500}}>{u.name}</td>
                  <td style={{color: 'var(--text-secondary)'}}>{u.email}</td>
                  <td>
                    <span className={`badge ${
                      u.role === 'admin' ? 'badge-red' : 
                      u.role === 'doctor' ? 'badge-blue' : 
                      u.role === 'receptionist' ? 'badge-yellow' : 'badge-green'
                    }`}>
                      {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                    </span>
                  </td>
                  <td>{u.phone || '-'}</td>
                  <td style={{color: 'var(--text-secondary)'}}>{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr><td colSpan="5" style={{textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)'}}>No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
