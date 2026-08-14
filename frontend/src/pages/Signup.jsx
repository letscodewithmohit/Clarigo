import React, { useState } from 'react';
import api from '../services/api';
import { Link, useNavigate } from 'react-router-dom';

const emailRegex = /^\S+@\S+\.\S+$/;

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'User' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '', general: '' }));
  }

  function validate() {
    const nextErrors = {};

    if (!form.name) nextErrors.name = 'Name is required';

    if (!form.email) nextErrors.email = 'Email is required';
    else if (!emailRegex.test(form.email)) nextErrors.email = 'Enter a valid email address';

    if (!form.password) nextErrors.password = 'Password is required';
    else if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters';

    if (!form.role) nextErrors.role = 'Please select a role';

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      await api.post('/auth/signup', form);
      alert('Signup successful — please login');
      navigate('/login');
    } catch (err) {
      setErrors({ general: err?.response?.data?.message || 'Signup failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card auth-card--signup">
        <div className="auth-visual">
       
          <span className="eyebrow">Join us</span>
          <h1>Create your account</h1>
          <p>
            create your new account.
          </p>
        </div>

        <div className="auth-form-panel">
          <div className="auth-header">
           
            <h2>Sign up</h2>
          </div>

          {errors.general && <div className="alert alert-danger">{errors.general}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className={`field-group ${errors.name ? 'error' : ''}`}>
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
              />
              {errors.name && <small>{errors.name}</small>}
            </div>

            <div className={`field-group ${errors.email ? 'error' : ''}`}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="email@example.com"
              />
              {errors.email && <small>{errors.email}</small>}
            </div>

            <div className={`field-group ${errors.password ? 'error' : ''}`}>
              <label htmlFor="password">Password</label>
              <div className="password-wrap">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && <small>{errors.password}</small>}
            </div>

            <div className={`field-group ${errors.role ? 'error' : ''}`}>
              <label htmlFor="role">Role</label>
              <select id="role" name="role" value={form.role} onChange={handleChange}>
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>
              {errors.role && <small>{errors.role}</small>}
            </div>

            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? 'Creating account...' : 'Sign up'}
            </button>

            <p className="switch-text">
              Already have an account? <Link to="/login">Login here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
