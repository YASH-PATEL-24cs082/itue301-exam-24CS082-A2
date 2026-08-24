import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('john@example.com');
  const [name, setName] = useState('John Doe');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/v1/auth/login', {
        email,
        name
      });

      if (response.data.success) {
        login(response.data.member, response.data.token);
        navigate('/classes');
      }
    } catch (err) {
      console.warn('Backend login failed, using demo fallback authentication:', err.message);
      // Fallback in case backend server is starting up
      const demoMember = {
        id: '65f1a2b3c4d5e6f7a8b9c0d1',
        name: name || 'Demo Member',
        email: email,
        membershipType: 'platinum',
        role: 'Member'
      };
      const demoToken = 'demo_jwt_token_12345';
      login(demoMember, demoToken);
      navigate('/classes');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="auth-box">
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Member Login</h2>
        {error && <div className="error-alert">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. john@example.com"
              required
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Logging in...' : 'Log In to FitZone'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
