const API_BASE_URL = 'https://cmsback.sampaarsh.cloud';

export const fetchWithAuth = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
        // Optional: Handle token expiration globally here
    }
    throw new Error(data.error || data.message || 'Something went wrong');
  }

  return data;
};

// Auth API
export const loginAPI = (email, password) => {
    return fetchWithAuth('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });
};

// Admin API
export const getClinicInfo = () => fetchWithAuth('/admin/clinic');
export const getUsers = () => fetchWithAuth('/admin/users');
export const createUser = (userData) => fetchWithAuth('/admin/users', {
    method: 'POST',
    body: JSON.stringify(userData),
});

// Patient API
export const bookAppointment = (data) => fetchWithAuth('/appointments', {
    method: 'POST',
    body: JSON.stringify(data),
});
export const getMyAppointments = () => fetchWithAuth('/appointments/my');
export const getAppointmentDetails = (id) => fetchWithAuth(`/appointments/${id}`);

// Receptionist API
export const getDailyQueue = (date) => fetchWithAuth(`/queue?date=${date}`);
export const updateQueueStatus = (id, status) => fetchWithAuth(`/queue/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
});

// Doctor API
export const getDoctorQueue = () => fetchWithAuth('/doctor/queue');
export const addPrescription = (appointmentId, data) => fetchWithAuth(`/prescriptions/${appointmentId}`, {
    method: 'POST',
    body: JSON.stringify(data),
});
export const getMyPrescriptions = () => fetchWithAuth('/prescriptions/my');
export const addReport = (appointmentId, data) => fetchWithAuth(`/reports/${appointmentId}`, {
    method: 'POST',
    body: JSON.stringify(data),
});
export const getMyReports = () => fetchWithAuth('/reports/my');
