/*import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, sendSignupOTP } = useAuth();
  const navigate = useNavigate();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    
    // Full name validation: at least two words, only letters
    const nameRegex = /^[a-zA-Z]+(?:\s+[a-zA-Z]+)+$/;
    if (!nameRegex.test(name.trim())) {
      setError('Please enter your full name (at least two words, letters only).');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await sendSignupOTP(email);
      setOtpSent(true);
      setError('OTP sent! Please check your email (or backend terminal).');
    } catch (err) {
      setError(err.message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      setError('');
      setLoading(true);
      await sendSignupOTP(email);
      setError('A new OTP has been sent! Please check your email.');
    } catch (err) {
      setError(err.message || 'Failed to resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndSignup = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await signup(name, email, password, otp);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to sign up.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center" style={{ minHeight: '80vh' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
        <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>
        {error && (
          <div className={`text-sm text-center mb-4 ${error.includes('sent') ? 'text-primary' : 'text-danger'}`}>
            {error}
          </div>
        )}
        
        {!otpSent ? (
          <form onSubmit={handleSendOTP} className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-semibold mb-2 block">Full Name</label>
              <input 
                type="text" 
                className="input" 
                placeholder="John Doe"
                value={name} 
                onChange={e => setName(e.target.value)} 
                required 
              />
            </div>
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
                placeholder="Create a strong password"
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
              />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary mt-4" style={{ width: '100%' }}>
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyAndSignup} className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-semibold mb-2 block">Enter OTP</label>
              <input 
                type="text" 
                className="input" 
                placeholder="6-digit OTP"
                value={otp} 
                onChange={e => setOtp(e.target.value)} 
                required 
                maxLength={6}
              />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary mt-4" style={{ width: '100%' }}>
              {loading ? 'Verifying...' : 'Verify OTP & Sign up'}
            </button>
            <div className="flex justify-between items-center mt-2">
              <button 
                type="button" 
                onClick={() => { setOtpSent(false); setError(''); setOtp(''); }} 
                className="text-sm text-muted hover:text-white bg-transparent border-none cursor-pointer"
              >
                Change Email
              </button>
              <button 
                type="button" 
                onClick={handleResendOTP} 
                disabled={loading}
                className="text-sm text-primary hover:text-white bg-transparent border-none cursor-pointer font-semibold"
              >
                Resend OTP
              </button>
            </div>
          </form>
        )}
        
        <div className="mt-4 text-center text-sm text-muted">
          Already have an account? <Link to="/login" className="text-primary hover:text-white transition">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;*/





import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, sendSignupOTP } = useAuth();
  const navigate = useNavigate();

  // ✅ Gmail validation
  const isValidGmail = (email) => {
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();

    // ✅ Full name validation
    const nameRegex = /^[a-zA-Z]+(?:\s+[a-zA-Z]+)+$/;
    if (!nameRegex.test(name.trim())) {
      setError('Please enter your full name (at least two words, letters only).');
      return;
    }

    // 🔒 Gmail validation
    if (!isValidGmail(email)) {
      setError('Only Gmail accounts are allowed');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await sendSignupOTP(email);
      setOtpSent(true);
      setError('OTP sent! Please check your Gmail.');
    } catch (err) {
      setError(err.message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    // 🔒 Gmail validation again (safety)
    if (!isValidGmail(email)) {
      setError('Only Gmail accounts are allowed');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await sendSignupOTP(email);
      setError('A new OTP has been sent! Please check your Gmail.');
    } catch (err) {
      setError(err.message || 'Failed to resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndSignup = async (e) => {
    e.preventDefault();

    // 🔒 Final Gmail check before account creation
    if (!isValidGmail(email)) {
      setError('Only Gmail accounts are allowed');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await signup(name, email, password, otp);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to sign up.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center" style={{ minHeight: '80vh' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
        <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>

        {error && (
          <div className={`text-sm text-center mb-4 ${error.includes('sent') ? 'text-primary' : 'text-danger'}`}>
            {error}
          </div>
        )}

        {!otpSent ? (
          <form onSubmit={handleSendOTP} className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-semibold mb-2 block">Full Name</label>
              <input 
                type="text" 
                className="input" 
                placeholder="John Doe"
                value={name} 
                onChange={e => setName(e.target.value)} 
                required 
              />
            </div>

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
                placeholder="Create a strong password"
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
              />
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary mt-4" style={{ width: '100%' }}>
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyAndSignup} className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-semibold mb-2 block">Enter OTP</label>
              <input 
                type="text" 
                className="input" 
                placeholder="6-digit OTP"
                value={otp} 
                onChange={e => setOtp(e.target.value)} 
                required 
                maxLength={6}
              />
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary mt-4" style={{ width: '100%' }}>
              {loading ? 'Verifying...' : 'Verify OTP & Sign up'}
            </button>

            <div className="flex justify-between items-center mt-2">
              <button 
                type="button" 
                onClick={() => { setOtpSent(false); setError(''); setOtp(''); }} 
                className="text-sm text-muted hover:text-white bg-transparent border-none cursor-pointer"
              >
                Change Email
              </button>

              <button 
                type="button" 
                onClick={handleResendOTP} 
                disabled={loading}
                className="text-sm text-primary hover:text-white bg-transparent border-none cursor-pointer font-semibold"
              >
                Resend OTP
              </button>
            </div>
          </form>
        )}

        <div className="mt-4 text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:text-white transition">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;