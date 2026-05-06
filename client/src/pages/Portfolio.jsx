import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useWeb3 } from '../context/Web3Context';
import { Link } from 'react-router-dom';
import { ethers } from 'ethers';
import AddMoneyModal from '../components/AddMoneyModal';
import PortfolioChart from '../components/PortfolioChart';

// Mock Portfolio history data
const portfolioHistory = [
  { date: '2024-03-01', value: 92000 },
  { date: '2024-03-05', value: 94500 },
  { date: '2024-03-10', value: 93000 },
  { date: '2024-03-15', value: 97000 },
  { date: '2024-03-20', value: 96000 },
  { date: '2024-03-25', value: 100000 },
];
const TOKEN_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Placeholder

function Portfolio() {
  const { currentUser } = useAuth();
  const { account, provider } = useWeb3();
  const [holdings, setHoldings] = useState([]);
  const [cryptoBalance, setCryptoBalance] = useState("0");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    const fetchPortfolio = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/portfolio', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        setHoldings(res.data);
      } catch (err) {
        console.error("Failed to fetch portfolio", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, [currentUser]);

  useEffect(() => {
    if (account && provider) {
      const fetchWeb3Balance = async () => {
        try {
          const contract = new ethers.Contract(TOKEN_ADDRESS, tokenABI, provider);
          const bal = await contract.balanceOf(account);
          setCryptoBalance(ethers.formatUnits(bal, 18));
        } catch (err) {
          console.error("Error fetching Web3 balance", err);
        }
      };
      // For mock purposes we just set it here if fetching fails, or fetch it.
      fetchWeb3Balance();
    }
  }, [account, provider]);

  if (!currentUser) return <div className="text-center mt-10">Please login to view portfolio.</div>;
  if (loading) return <div className="text-center mt-10">Loading portfolio...</div>;

  const totalValue = holdings.reduce((sum, h) => sum + (h.quantity * h.averagePrice), 0);

  return (
    <>
      <div>
      <h1 className="text-2xl font-bold mb-6">Your Portfolio</h1>
      
      <div className="grid" style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem'
      }}>
        {/* Total Value Card */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <p className="text-sm text-muted mb-1">Total Stocks Value</p>
          <h2 className="text-3xl font-bold">${totalValue.toFixed(2)}</h2>
          <p className="text-sm text-success mt-2">+5.2% Overall Return (Simulated)</p>
        </div>

        {/* Buying Power */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <p className="text-sm text-muted mb-1">Available Funds (Virtual)</p>
          <h2 className="text-3xl font-bold">${currentUser.balance.toFixed(2)}</h2>
          <button className="btn btn-primary mt-4 text-sm" style={{ width: '100%' }} onClick={() => setShowModal(true)}>+ Add Money</button>
        </div>

        {/* Web3 Holdings */}
        <div className="glass-card" style={{ padding: '2rem', border: '1px solid var(--accent-primary)' }}>
          <p className="text-sm text-muted mb-1">Web3 Holdings (GCC Token)</p>
          <h2 className="text-3xl font-bold">{Number(cryptoBalance).toFixed(2)} GCC</h2>
          {!account && <button className="btn btn-primary mt-4 text-sm" style={{ width: '100%' }}>Connect Wallet</button>}
        </div>
        <PortfolioChart data={portfolioHistory} />
      </div>

      <h3 className="text-xl font-bold mb-4 mt-8">Stock Holdings</h3>
      <div className="glass-card" style={{ overflow: 'hidden' }}>
        {holdings.length === 0 ? (
          <div className="p-6 text-center text-muted">No stocks in your portfolio.</div>
        ) : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-tertiary)' }}>
                <th style={{ padding: '1rem' }}>Asset</th>
                <th style={{ padding: '1rem' }}>Quantity</th>
                <th style={{ padding: '1rem' }}>Avg. Price</th>
                <th style={{ padding: '1rem' }}>Current Value</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((h, i) => (
                <tr key={h._id} style={{ borderBottom: i !== holdings.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <td style={{ padding: '1rem' }}>
                    <Link to={`/asset/${h.symbol}`} className="font-bold hover:text-accent-primary transition">{h.symbol}</Link>
                    <div className="text-xs text-muted mt-1">{h.type.toUpperCase()}</div>
                  </td>
                  <td style={{ padding: '1rem' }}>{h.quantity}</td>
                  <td style={{ padding: '1rem' }}>${h.averagePrice.toFixed(2)}</td>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>${(h.quantity * h.averagePrice).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
    {showModal && <AddMoneyModal onClose={() => setShowModal(false)} />}
    </>
  );
}

export default Portfolio;
