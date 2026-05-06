import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { ShieldCheck, Loader2, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

const PaymentGateway = () => {
  const { gateway } = useParams();
  const [searchParams] = useSearchParams();
  const amount = searchParams.get('amount') || '0';
  const navigate = useNavigate();
  const { updateBalance } = useAuth();
  const { notify } = useNotification();

  const [status, setStatus] = useState('redirecting'); // redirecting, authenticating, processing, success, error
  const [progress, setProgress] = useState(0);

  const gatewayInfo = {
    upi: { name: 'UPI Gateway', icon: '💳', color: '#10b981' },
    card: { name: 'Secure Card Server', icon: '🏦', color: '#3b82f6' },
    netbank: { name: 'Bank Portal', icon: '🌐', color: '#6366f1' },
    apple: { name: 'Apple Pay', icon: '🍎', color: '#ffffff' },
    google: { name: 'Google Pay', icon: '🇬', color: '#4285f4' },
    amazon: { name: 'Amazon Pay', icon: '🅰', color: '#ff9900' },
    crypto: { name: 'Blockchain Network', icon: '🔗', color: '#f59e0b' },
    paypal: { name: 'PayPal Checkout', icon: '🅿', color: '#003087' },
  }[gateway] || { name: 'Secure Gateway', icon: '🔒', color: 'var(--accent-primary)' };

  useEffect(() => {
    let timer;
    
    // Step 1: Redirecting
    timer = setTimeout(() => {
      setStatus('authenticating');
      setProgress(30);
    }, 1500);

    // Step 2: Authenticating
    const timer2 = setTimeout(() => {
      setStatus('processing');
      setProgress(60);
    }, 3500);

    // Step 3: API Call & Success
    const timer3 = setTimeout(async () => {
      try {
        const res = await axios.post(
          'http://localhost:5000/api/auth/add-funds',
          { amount: parseFloat(amount) },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
        updateBalance(res.data.balance);
        setStatus('success');
        setProgress(100);
        notify(`Successfully added ₹${parseFloat(amount).toLocaleString()} via ${gatewayInfo.name}!`);
      } catch (err) {
        setStatus('error');
        notify('Payment failed. Please try again.', 'error');
      }
    }, 6000);

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [amount, gateway, updateBalance, notify, gatewayInfo.name]);

  const renderContent = () => {
    switch (status) {
      case 'redirecting':
        return (
          <div className="text-center animate-pulse">
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>{gatewayInfo.icon}</div>
            <h2 className="text-2xl font-bold mb-2">Redirecting to {gatewayInfo.name}</h2>
            <p className="text-muted">Please do not close this window or refresh the page.</p>
          </div>
        );
      case 'authenticating':
        return (
          <div className="text-center">
            <Loader2 className="animate-spin mx-auto mb-6 text-accent-primary" size={48} />
            <h2 className="text-2xl font-bold mb-2">Verifying Identity</h2>
            <p className="text-muted">Securely authenticating with {gatewayInfo.name}...</p>
          </div>
        );
      case 'processing':
        return (
          <div className="text-center">
            <div className="flex justify-center gap-2 mb-6">
              <Loader2 className="animate-spin text-accent-primary" size={32} />
              <ShieldCheck className="text-accent-primary" size={32} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Processing Payment</h2>
            <p className="text-muted">Finalizing transaction for ₹{parseFloat(amount).toLocaleString()}</p>
          </div>
        );
      case 'success':
        return (
          <div className="text-center">
            <CheckCircle2 className="mx-auto mb-6 text-success" size={64} />
            <h2 className="text-3xl font-bold mb-2">Payment Successful!</h2>
            <p className="text-muted mb-8">₹{parseFloat(amount).toLocaleString()} has been added to your TradeNest balance.</p>
            <button onClick={() => navigate('/')} className="btn btn-primary px-8">Return to Dashboard</button>
          </div>
        );
      case 'error':
        return (
          <div className="text-center">
            <AlertCircle className="mx-auto mb-6 text-danger" size={64} />
            <h2 className="text-2xl font-bold mb-2">Transaction Failed</h2>
            <p className="text-muted mb-8">Something went wrong while processing your payment with {gatewayInfo.name}.</p>
            <div className="flex gap-4 justify-center">
              <button onClick={() => navigate('/dashboard')} className="btn btn-outline">Back</button>
              <button onClick={() => window.location.reload()} className="btn btn-primary">Try Again</button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container min-h-[80vh] flex items-center justify-center">
      <div className="glass-card w-full max-w-xl p-12 relative overflow-hidden">
        {/* Progress Bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, height: '4px',
          width: `${progress}%`, background: 'var(--accent-primary)',
          transition: 'width 0.5s ease-out'
        }} />

        <div className="absolute top-6 left-6">
          <button onClick={() => navigate(-1)} className="text-muted hover:text-white flex items-center gap-2 text-sm">
            <ArrowLeft size={16} /> Cancel
          </button>
        </div>

        <div className="flex flex-col items-center">
          {renderContent()}
        </div>

        <div className="mt-12 pt-8 border-t border-white border-opacity-5 flex justify-between items-center text-[10px] text-muted tracking-widest uppercase">
          <div className="flex items-center gap-2">
            <ShieldCheck size={12} /> SSL SECURE 256-BIT ENCRYPTION
          </div>
          <div>TRANSACTION ID: #TN-{Date.now().toString().slice(-6)}</div>
        </div>
      </div>
    </div>
  );
};

export default PaymentGateway;
