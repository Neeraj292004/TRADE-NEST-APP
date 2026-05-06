/*import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to log in. Check your credentials.');
    }
  };

  return (
    <div className="flex justify-center items-center" style={{ minHeight: '80vh' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
        <h2 className="text-2xl font-bold mb-6 text-center">Welcome Back</h2>
        {error && <div className="text-danger mb-4 text-sm text-center">{error}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-semibold mb-2 block">Email Address</label>
            <input 
              type="email" 
              className="input" 
              placeholder="name@example.com"
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div>
            <label className="text-sm font-semibold mb-2 block">Password</label>
            <input 
              type="password" 
              className="input" 
              placeholder="••••••••"
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary mt-4" style={{ width: '100%' }}>Login</button>
        </form>
        <div className="mt-4 text-center text-sm text-muted">
          Don't have an account? <Link to="/signup" className="text-primary hover:text-white transition">Sign up</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;*/



import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  // ✅ Gmail validation function
  const isValidGmail = (email) => {
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔒 Gmail check before API call
    if (!isValidGmail(email)) {
      setError('Only Gmail accounts are allowed');
      return;
    }

    try {
      setError('');
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to log in. Check your credentials.');
    }
  };

  return (
    <div className="flex justify-center items-center" style={{ minHeight: '80vh' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
        <h2 className="text-2xl font-bold mb-6 text-center">Welcome Back</h2>

        {error && (
          <div className="text-danger mb-4 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-semibold mb-2 block">Email Address</label>
            <input 
              type="email" 
              className="input" 
              placeholder="name@gmail.com"
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div>
            <label className="text-sm font-semibold mb-2 block">Password</label>
            <input 
              type="password" 
              className="input" 
              placeholder="••••••••"
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary mt-4" 
            style={{ width: '100%' }}
          >
            Login
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-muted">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary hover:text-white transition">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;