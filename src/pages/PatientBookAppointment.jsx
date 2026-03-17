import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookAppointment } from '../services/api';

const PatientBookAppointment = () => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleBook = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await bookAppointment({appointmentDate: date, timeSlot: formatTime(time)  });
      setSuccess('Your appointment has been booked successfully!');
      setTimeout(() => navigate('/patient/appointments'), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Get tomorrow's date for minimum selection limit
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '1.5rem', textAlign: 'center' }}>Book a New Appointment</h2>
      
      <div className="card" style={{ padding: '2.5rem' }}>
        {error && <div className="error-message" style={{marginBottom: '1.5rem', padding: '1rem', background: '#fee2e2', borderRadius: '0.5rem', textAlign: 'center'}}>{error}</div>}
        {success && <div style={{marginBottom: '1.5rem', padding: '1rem', background: 'var(--success)', color: 'white', borderRadius: '0.5rem', textAlign: 'center', fontWeight: '500'}}>{success}</div>}
        
        <form onSubmit={handleBook}>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{ fontWeight: 600 }}>Select Date</label>
            <input 
              type="date" 
              className="form-input" 
              style={{ padding: '0.75rem', fontSize: '1rem' }}
              value={date} 
              onChange={e => setDate(e.target.value)} 
              required 
              min={minDate} 
            />
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label" style={{ fontWeight: 600 }}>Select Time Slot</label>
            <select 
              className="form-select" 
              style={{ padding: '0.75rem', fontSize: '1rem' }}
              value={time} 
              onChange={e => setTime(e.target.value)} 
              required
            >
              <option value="" disabled>-- Please select an available slot --</option>
              <option value="09:00 AM">09:00 AM - 09:30 AM</option>
              <option value="09:30 AM">09:30 AM - 10:00 AM</option>
              <option value="10:00 AM">10:00 AM - 10:30 AM</option>
              <option value="10:30 AM">10:30 AM - 11:00 AM</option>
              <option value="11:00 AM">11:00 AM - 11:30 AM</option>
              <option value="11:30 AM">11:30 AM - 12:00 PM</option>
              <option value="02:00 PM">02:00 PM - 02:30 PM</option>
              <option value="02:30 PM">02:30 PM - 03:00 PM</option>
              <option value="03:00 PM">03:00 PM - 03:30 PM</option>
              <option value="03:30 PM">03:30 PM - 04:00 PM</option>
              <option value="04:00 PM">04:00 PM - 04:30 PM</option>
              <option value="04:30 PM">04:30 PM - 05:00 PM</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '0.875rem', fontSize: '1.125rem' }}
            disabled={loading || success}
          >
            {loading ? 'Processing...' : 'Confirm Appointment Booking'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PatientBookAppointment;
