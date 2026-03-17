import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { addPrescription, addReport } from '../services/api';

const DoctorAddRecord = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const patientName = location.state?.patientName || 'Unknown Patient';

  const [activeTab, setActiveTab] = useState('prescription');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Prescription State
  const [prescNotes, setPrescNotes] = useState('');
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', duration: '' }]);

  // Report State
  const [diagnosis, setDiagnosis] = useState('');
  const [tests, setTests] = useState(['']);
  const [remarks, setRemarks] = useState('');

  // Helpers
  const handleAddMedicine = () => setMedicines([...medicines, { name: '', dosage: '', duration: '' }]);
  const updateMedicine = (idx, field, val) => {
    const arr = [...medicines];
    arr[idx][field] = val;
    setMedicines(arr);
  };
  const removeMedicine = (idx) => setMedicines(medicines.filter((_, i) => i !== idx));

  const handleAddTest = () => setTests([...tests, '']);
  const updateTest = (idx, val) => {
    const arr = [...tests];
    arr[idx] = val;
    setTests(arr);
  };
  const removeTest = (idx) => setTests(tests.filter((_, i) => i !== idx));

  const submitPrescription = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await addPrescription(appointmentId, {
        notes: prescNotes,
        medicines: medicines.filter(m => m.name.trim() !== '')
      });
      alert('Prescription saved successfully!');
      setActiveTab('report'); // Switch to report automatically
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const submitReport = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await addReport(appointmentId, {
        diagnosis,
        remarks,
        tests: tests.filter(t => t.trim() !== '')
      });
      alert('Report saved successfully!');
      navigate('/doctor'); // Go back to queue
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <button className="btn btn-gray" onClick={() => navigate('/doctor')}>&larr; Back to Queue</button>
        <h2 style={{ color: 'var(--primary-color)', margin: 0 }}>Patient Record: {patientName}</h2>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', background: '#f8fafc' }}>
          <button 
            style={{flex: 1, padding: '1rem', border: 'none', background: activeTab === 'prescription' ? 'white' : 'transparent', fontWeight: 600, color: activeTab === 'prescription' ? 'var(--primary-color)' : 'var(--text-secondary)', cursor: 'pointer', borderBottom: activeTab === 'prescription' ? '2px solid var(--primary-color)' : '2px solid transparent'}}
            onClick={() => setActiveTab('prescription')}
          >
            Prescription Details
          </button>
          <button 
            style={{flex: 1, padding: '1rem', border: 'none', background: activeTab === 'report' ? 'white' : 'transparent', fontWeight: 600, color: activeTab === 'report' ? 'var(--primary-color)' : 'var(--text-secondary)', cursor: 'pointer', borderBottom: activeTab === 'report' ? '2px solid var(--primary-color)' : '2px solid transparent', borderLeft: '1px solid var(--border-color)'}}
            onClick={() => setActiveTab('report')}
          >
            Medical Diagnostic Report
          </button>
        </div>

        <div style={{ padding: '2rem' }}>
          {error && <div className="error-message" style={{marginBottom: '1.5rem', padding: '1rem', background: '#fee2e2', borderRadius: '0.5rem'}}>{error}</div>}

          {activeTab === 'prescription' && (
            <form onSubmit={submitPrescription}>
              <div className="form-group">
                <label className="form-label">General Medical Notes</label>
                <textarea 
                  className="form-textarea" 
                  value={prescNotes} 
                  onChange={e => setPrescNotes(e.target.value)}
                  placeholder="General advice, diet recommendations, resting period..."
                />
              </div>

              <div style={{ marginTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1rem', margin: 0 }}>Medicine List</h3>
                  <button type="button" className="btn btn-sm btn-info" onClick={handleAddMedicine}>+ Add Medicine</button>
                </div>
                
                {medicines.map((med, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1rem', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', background: '#f8fafc' }}>
                    <div className="form-group" style={{ flex: 2, marginBottom: 0 }}>
                      <label className="form-label">Medicine Name</label>
                      <input type="text" className="form-input" placeholder="e.g. Paracetamol 500mg" value={med.name} onChange={e => updateMedicine(idx, 'name', e.target.value)} required />
                    </div>
                    <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                      <label className="form-label">Dosage Instructions</label>
                      <input type="text" className="form-input" placeholder="e.g. 1-0-1 after food" value={med.dosage} onChange={e => updateMedicine(idx, 'dosage', e.target.value)} required />
                    </div>
                    <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                      <label className="form-label">Duration</label>
                      <input type="text" className="form-input" placeholder="e.g. 5 days" value={med.duration} onChange={e => updateMedicine(idx, 'duration', e.target.value)} required />
                    </div>
                    {medicines.length > 1 && (
                      <button type="button" className="btn btn-sm btn-danger" style={{marginTop: '1.75rem'}} onClick={() => removeMedicine(idx)}>Remove</button>
                    )}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Saving...' : 'Save Prescription & Continue'}
                </button>
              </div>
            </form>
          )}

          {activeTab === 'report' && (
            <form onSubmit={submitReport}>
              <div className="form-group">
                <label className="form-label">Final Diagnosis</label>
                <input type="text" className="form-input" value={diagnosis} onChange={e => setDiagnosis(e.target.value)} required placeholder="e.g. Viral Fever" />
              </div>

              <div className="form-group" style={{ marginTop: '1.5rem' }}>
                <label className="form-label">Doctor's Remarks</label>
                <textarea className="form-textarea" value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="Next steps, follow-up date..." />
              </div>

              <div style={{ marginTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1rem', margin: 0 }}>Recommended Diagnostics/Tests</h3>
                  <button type="button" className="btn btn-sm btn-info" onClick={handleAddTest}>+ Add Test</button>
                </div>
                
                {tests.map((test, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <input type="text" className="form-input" placeholder={`Test ${idx + 1} Name`} value={test} onChange={e => updateTest(idx, e.target.value)} />
                    {tests.length > 1 && (
                      <button type="button" className="btn btn-sm btn-danger" onClick={() => removeTest(idx)}>Remove</button>
                    )}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                <button type="button" className="btn btn-gray" onClick={() => navigate('/doctor')}>Cancel</button>
                <button type="submit" className="btn btn-success" disabled={submitting}>
                  {submitting ? 'Saving...' : 'Complete & Save Medical Report'}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};

export default DoctorAddRecord;
