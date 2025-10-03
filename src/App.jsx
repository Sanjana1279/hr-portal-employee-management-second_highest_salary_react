import React, { useEffect, useState } from 'react';
import RegistrationForm from './components/RegistrationForm';
import EmployeeList from './components/EmployeeList';
import { getSecondHighest } from './utils/salaryUtils';

const STORAGE_KEY = 'ems_employees_v1';

export default function App() {
  const [employees, setEmployees] = useState([]);

  // load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setEmployees(JSON.parse(raw));
    } catch (e) {
      console.error('Failed to read employees from storage', e);
    }
  }, []);

  // save employees to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
  }, [employees]);

  function addEmployee(emp) {
    // basic id generation
    const id = Date.now().toString();
    setEmployees(prev => [...prev, { id, ...emp }]);
  }

  function removeEmployee(id) {
    setEmployees(prev => prev.filter(e => e.id !== id));
  }

  const secondHighest = getSecondHighest(
    employees.map(e => Number(e.expectedSalary))
  );

  return (
    <div className="container">
      <header>
        <h1>HR Portal — Employee Management System</h1>
        <p className="muted">Register candidates and view salary stats</p>
      </header>

      <main>
        <div className="grid">
          <div className="card">
            <h2>Register Candidate</h2>
            <RegistrationForm onSubmit={addEmployee} />
          </div>

          <div className="card">
            <h2>Employees</h2>
            <EmployeeList employees={employees} onRemove={removeEmployee} />

            <div className="stat">
              <strong>Second highest expected salary:</strong>
              <div className="value">
                {secondHighest === null
                  ? 'Not available (need at least 2 distinct salaries)'
                  : `₹ ${secondHighest.toLocaleString('en-IN')}`}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="muted">
        Small demo — data stored in browser localStorage.
      </footer>
    </div>
  );
}
