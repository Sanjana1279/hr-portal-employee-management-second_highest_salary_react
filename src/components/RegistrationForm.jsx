import React, { useState } from 'react';

export default function RegistrationForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    username: '',
    password: '',
    expectedSalary: ''
  });
  const [error, setError] = useState('');

  // helper to update form state
  const update = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  // handle submit
  const handleSubmit = e => {
    e.preventDefault();
    setError('');

    const salary = Number(form.expectedSalary);
    if (Number.isNaN(salary) || salary <= 0) {
      return setError('Expected salary must be a positive number');
    }

    // send sanitized object
    onSubmit({
      name: form.name.trim(),
      username: form.username.trim(),
      // NOTE: don’t store plain passwords in real apps
      password: form.password,
      expectedSalary: salary
    });

    // reset
    setForm({ name: '', username: '', password: '', expectedSalary: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      {error && <div className="error">{error}</div>}

      <label>
        Full name
        <input
          value={form.name}
          onChange={e => update('name', e.target.value)}
          placeholder="e.g. Priya Sharma"
        />
      </label>

      <label>
        Username
        <input
          value={form.username}
          onChange={e => update('username', e.target.value)}
          placeholder="username"
        />
      </label>

      <label>
        Password
        <input
          type="password"
          value={form.password}
          onChange={e => update('password', e.target.value)}
          placeholder="password"
        />
      </label>

      <label>
        Expected salary (₹)
        <input
          value={form.expectedSalary}
          onChange={e => update('expectedSalary', e.target.value)}
          placeholder="e.g. 50000"
        />
      </label>

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit">Register</button>
      </div>
    </form>
  );
}
