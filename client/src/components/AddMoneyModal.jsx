import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const BANKS = ['HDFC Bank', 'SBI', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'PNB', 'Bank of Baroda', 'Yes Bank'];

const TABS = [
  { id: 'upi',     label: '💳 UPI',         icon: '💳' },
  { id: 'card',    label: '🏦 Card',         icon: '🏦' },
  { id: 'netbank', label: '🌐 Net Banking',  icon: '🌐' },
  { id: 'apple',   label: '🍎 Apple Pay',    icon: '🍎' },
  { id: 'google',  label: '🇬 Google Pay',    icon: '🇬' },
  { id: 'amazon',  label: '🅰 Amazon Pay',    icon: '🅰' },
  { id: 'crypto',  label: '🔗 Crypto',       icon: '🔗' },
  { id: 'paypal',  label: '🅿 PayPal',       icon: '🅿' },
];

function AddMoneyModal({ onClose }) {
  const navigate = useNavigate();
  const { currentUser, updateBalance } = useAuth();
  const { notify } = useNotification();
  const [activeTab, setActiveTab] = useState('upi');
  const [amount, setAmount] = useState('');
  const [upiId, setUpiId] = useState('');
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [bank, setBank] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handlePay = async () => {
    setError('');
    const num = parseFloat(amount);
    if (!num || num <= 0) { setError('Please enter a valid amount.'); return; }
    if (num > 100000) { setError('Maximum add limit is ₹1,00,000 per transaction.'); return; }

    // Tab-specific validations
    if (activeTab === 'upi' && (!upiId || !upiId.includes('@'))) {
      setError('Enter a valid UPI ID (e.g. name@upi)'); return;
    }
    if (activeTab === 'card') {
      if (card.number.replace(/\s/g, '').length < 16) { setError('Enter a valid 16-digit card number'); return; }
      if (!card.expiry || !card.cvv || !card.name) { setError('Fill all card details'); return; }
    }
    if (activeTab === 'netbank' && !bank) { setError('Select your bank'); return; }
    if (activeTab === 'paypal' && (!paypalEmail || !paypalEmail.includes('@'))) {
      setError('Enter a valid PayPal email'); return;
    }

    setLoading(true);
    // Simulate a redirect delay
    setTimeout(() => {
      onClose();
      navigate(`/payment/${activeTab}?amount=${num}`);
    }, 800);
  };

  const formatCard = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2);
    return digits;
  };

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
      }}
    >
      <div style={{
        background: 'var(--bg-secondary)', borderRadius: '20px',
        border: '1px solid var(--border)', boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
        width: '100%', maxWidth: '480px', overflow: 'hidden',
        animation: 'modalIn 0.2s ease'
      }}>
        {/* Header */}
        <div style={{
          padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderBottom: '1px solid var(--border)',
          background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(30,41,59,0))'
        }}>
          <div>
            <h2 style={{ fontWeight: 700, fontSize: '1.2rem' }}>Add Money</h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Current Balance: <strong style={{ color: 'var(--accent-primary)' }}>${currentUser?.balance?.toFixed(2)}</strong>
            </p>
          </div>
          <button onClick={onClose} style={{
            background: 'var(--bg-tertiary)', border: 'none', borderRadius: '50%',
            width: '36px', height: '36px', cursor: 'pointer', fontSize: '1rem', color: 'var(--text-primary)'
          }}>✕</button>
        </div>

        {success ? (
          <div style={{ padding: '3rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem', animation: 'bounce 0.5s ease' }}>✅</div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Payment Successful!</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              ₹{parseFloat(amount).toFixed(2)} added to your account
            </p>
            <p style={{ color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '1.5rem' }}>
              New Balance: ${currentUser?.balance?.toFixed(2)}
            </p>
            <button onClick={onClose} className="btn btn-primary" style={{ width: '100%' }}>Done</button>
          </div>
        ) : (
          <div style={{ padding: '1.5rem' }}>
            {/* Amount */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
                AMOUNT TO ADD (₹)
              </label>
              <input
                className="input"
                type="number"
                min="1"
                max="100000"
                placeholder="Enter amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                style={{ fontSize: '1.4rem', fontWeight: 700, textAlign: 'center' }}
              />
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                {[500, 1000, 5000, 10000].map(v => (
                  <button key={v} onClick={() => setAmount(v)}
                    style={{
                      flex: 1, padding: '0.35rem', fontSize: '0.75rem', cursor: 'pointer',
                      background: amount == v ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                      color: 'var(--text-primary)', border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-sm)', transition: 'all 0.15s'
                    }}>
                    ₹{v.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method Tabs */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.75rem' }}>
                PAYMENT METHOD
              </label>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {TABS.map(tab => (
                  <button key={tab.id} onClick={() => { setActiveTab(tab.id); setError(''); }}
                    style={{
                      padding: '0.45rem 0.8rem', fontSize: '0.78rem', cursor: 'pointer',
                      borderRadius: 'var(--radius-sm)', border: '1px solid',
                      borderColor: activeTab === tab.id ? 'var(--accent-primary)' : 'var(--border)',
                      background: activeTab === tab.id ? 'rgba(16,185,129,0.15)' : 'var(--bg-primary)',
                      color: activeTab === tab.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      fontWeight: activeTab === tab.id ? 600 : 400,
                      transition: 'all 0.15s', fontFamily: 'inherit'
                    }}>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div style={{ marginBottom: '1rem' }}>
              {activeTab === 'upi' && (
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
                    UPI ID
                  </label>
                  <input className="input" placeholder="yourname@upi" value={upiId} onChange={e => setUpiId(e.target.value)} />
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
                    Supported: GPay, PhonePe, Paytm, BHIM
                  </div>
                </div>
              )}

              {activeTab === 'card' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <input className="input" placeholder="Card Number" value={card.number}
                    onChange={e => setCard(c => ({ ...c, number: formatCard(e.target.value) }))}
                    maxLength={19} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <input className="input" placeholder="MM/YY" value={card.expiry}
                      onChange={e => setCard(c => ({ ...c, expiry: formatExpiry(e.target.value) }))} />
                    <input className="input" placeholder="CVV" value={card.cvv}
                      onChange={e => setCard(c => ({ ...c, cvv: e.target.value.slice(0, 3) }))} type="password" maxLength={3} />
                  </div>
                  <input className="input" placeholder="Name on Card" value={card.name}
                    onChange={e => setCard(c => ({ ...c, name: e.target.value }))} />
                </div>
              )}

              {activeTab === 'netbank' && (
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
                    SELECT BANK
                  </label>
                  <select className="input" value={bank} onChange={e => setBank(e.target.value)}
                    style={{ cursor: 'pointer' }}>
                    <option value="">-- Choose your bank --</option>
                    {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                  {bank && (
                    <div style={{
                      marginTop: '0.75rem', padding: '0.75rem', borderRadius: 'var(--radius-md)',
                      background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
                      fontSize: '0.8rem', color: 'var(--accent-primary)'
                    }}>
                      🔒 You will be redirected to {bank}'s secure login page.
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'apple' && (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🍎</div>
                  <p style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                    Pay securely with Apple Pay using your linked device.
                  </p>
                  <div style={{
                    padding: '0.75rem', borderRadius: 'var(--radius-md)',
                    background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',
                    fontSize: '0.8rem', color: 'var(--text-primary)'
                  }}>
                     Pay button will appear securely on checkout
                  </div>
                </div>
              )}

              {activeTab === 'google' && (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🇬</div>
                  <p style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                    Quick checkout with Google Pay. 
                  </p>
                  <div style={{
                    padding: '0.75rem', borderRadius: 'var(--radius-md)',
                    background: 'rgba(66,133,244,0.1)', border: '1px solid rgba(66,133,244,0.3)',
                    fontSize: '0.8rem', color: '#4285f4'
                  }}>
                    G Pay — Fast, simple and secure
                  </div>
                </div>
              )}

              {activeTab === 'amazon' && (
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
                    AMAZON PAY LINKED EMAIL
                  </label>
                  <input className="input" type="email" placeholder="email@amazon.com" />
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
                    Your Amazon balance or linked cards will be used.
                  </div>
                </div>
              )}

              {activeTab === 'crypto' && (
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🦊</div>
                  <p style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                    Pay directly from your connected wallet using ETH/USDC
                  </p>
                  <div style={{
                    padding: '0.75rem', borderRadius: 'var(--radius-md)',
                    background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
                    fontSize: '0.8rem', color: 'var(--accent-primary)'
                  }}>
                    ✅ MetaMask detected — wallet will prompt on payment
                  </div>
                </div>
              )}

              {activeTab === 'paypal' && (
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
                    PAYPAL EMAIL
                  </label>
                  <input className="input" type="email" placeholder="your@paypal.com" value={paypalEmail}
                    onChange={e => setPaypalEmail(e.target.value)} />
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
                    You'll receive a payment confirmation from PayPal.
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div style={{
                padding: '0.65rem 1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem',
                background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)',
                color: '#f87171', fontSize: '0.85rem'
              }}>
                {error}
              </div>
            )}

            <button
              onClick={handlePay}
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.85rem', fontSize: '1rem', fontWeight: 700, opacity: loading ? 0.7 : 1 }}
            >
              {loading ? '⏳ Processing...' : `💰 Pay ${amount ? `₹${parseFloat(amount || 0).toFixed(2)}` : 'Now'}`}
            </button>

            <p style={{ textAlign: 'center', fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
              🔒 Simulated sandbox payment — no real money charged
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AddMoneyModal;
