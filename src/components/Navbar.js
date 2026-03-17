import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-brand">
        Clinic Queue System
      </div>
      
      {user && (
        <>
          <div className="nav-links">
            {user.role === 'admin' && (
              <>
                <NavLink to="/admin" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Dashboard</NavLink>
              </>
            )}
            {user.role === 'receptionist' && (
              <>
                <NavLink to="/receptionist" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Daily Queue</NavLink>
              </>
            )}
            {user.role === 'doctor' && (
              <>
                <NavLink to="/doctor" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Today's Queue</NavLink>
              </>
            )}
            {user.role === 'patient' && (
              <>
                <NavLink to="/patient" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Dashboard</NavLink>
                <NavLink to="/patient/book" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Book Appointment</NavLink>
                <NavLink to="/patient/appointments" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>My Appointments</NavLink>
                <NavLink to="/patient/prescriptions" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>My Prescriptions</NavLink>
                <NavLink to="/patient/reports" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>My Reports</NavLink>
              </>
            )}
          </div>

          <div className="nav-user">
            {user.clinicCode && (
              <span className="badge badge-teal">{user.clinicCode}</span>
            )}
            <span>{user.name}</span>
            <button onClick={logout} className="btn btn-sm btn-gray">Logout</button>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
