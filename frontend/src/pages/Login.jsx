import React, { useState } from 'react';
import api from '../services/api';
import { Link, useNavigate } from 'react-router-dom';
import { setSession } from '../utils/auth';

const emailRegex = /^\S+@\S+\.\S+$/;

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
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

    if (!form.email) nextErrors.email = 'Email is required';
    else if (!emailRegex.test(form.email)) nextErrors.email = 'Enter a valid email address';

    if (!form.password) nextErrors.password = 'Password is required';
    else if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters';

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);

    try {
      const res = await api.post('/auth/login', form);
      setSession({ token: res.data.token, user: res.data.user });
      navigate('/dashboard');
    } catch (err) {
      setErrors({ general: err?.response?.data?.message || 'Login failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card auth-card--login">
        <div className="auth-visual">
          {/* <div className="brand-mark"></div> */}
          <span className="eyebrow">Welcome back</span>
          <h1>Access your Account</h1>
          <p>
            Manage your account.
          </p>
        </div>

        <div className="auth-form-panel">
          <div className="auth-header">
            <span className="eyebrow"></span>
            <h2>Login</h2>
          </div>

          {errors.general && <div className="alert alert-danger">{errors.general}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className={`field-group ${errors.email ? 'error' : ''}`}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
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
                  placeholder="Enter your password"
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

            <div className="form-row">
              <label className="checkbox-row">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <button type="button" className="text-link">Forgot password?</button>
            </div>

            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </button>

            <p className="switch-text">
              New here? <Link to="/signup">Create an account</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
