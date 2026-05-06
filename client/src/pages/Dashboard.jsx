import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LineChart from '../components/LineChart';
import { TrendingUp, Activity, BarChart3 } from 'lucide-react';

const CATEGORIES = ['All', 'Stocks', 'Crypto'];

function Dashboard() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [localQuery, setLocalQuery] = useState('');
  const { currentUser } = useAuth();

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/market/stocks');
        setStocks(res.data);
      } catch (err) {
        console.error("Failed to fetch stocks", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStocks();
    // Poll every 30s to simulate live prices
    const interval = setInterval(fetchStocks, 30000);
    return () => clearInterval(interval);
  }, []);

  const filtered = useMemo(() => {
    let list = stocks;
    if (category === 'Stocks') list = list.filter(s => s.type === 'stock');
    if (category === 'Crypto') list = list.filter(s => s.type === 'crypto');
    if (localQuery.trim()) {
      const q = localQuery.toLowerCase();
      list = list.filter(s => s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q));
    }
    return list;
  }, [stocks, category, localQuery]);

  const marketStats = useMemo(() => {
    const gainers = stocks.filter(s => s.change > 0).length;
    const losers = stocks.filter(s => s.change < 0).length;
    const avgChange = stocks.length ? (stocks.reduce((a, s) => a + s.change, 0) / stocks.length).toFixed(2) : 0;
    return { gainers, losers, avgChange };
  }, [stocks]);

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '50vh', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ width: '40px', height: '40px', border: '3px solid var(--accent-primary)', borderTop: '3px solid transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <span style={{ color: 'var(--text-secondary)' }}>Loading market data...</span>
    </div>
  );

  return (
    <div>
      {/* Hero Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 className="text-2xl font-bold" style={{ marginBottom: '0.4rem' }}>
          {currentUser ? `Welcome back, ${currentUser.name.split(' ')[0]} 👋` : 'Market Overview 📊'}
        </h1>
        <p className="text-muted">Track top stocks and cryptocurrencies in real-time.</p>
      </div>

      {/* Market Trends Chart */}
      <div className="glass-card mb-8" style={{ padding: '1.5rem' }}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Activity size={20} className="text-accent-primary" /> Market Trends (NIFTY 50)
          </h3>
          <div className="text-sm text-muted">Last 30 Days</div>
        </div>
        <LineChart data={stocks[0]?.history || []} height={250} />
      </div>

      {/* Market Stats Bar */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem'
      }}>
        {[
          { label: 'Gainers', value: marketStats.gainers, color: 'var(--accent-primary)', icon: '📈' },
          { label: 'Losers',  value: marketStats.losers,  color: 'var(--danger)',          icon: '📉' },
          { label: 'Avg Change', value: `${marketStats.avgChange}%`,
            color: parseFloat(marketStats.avgChange) >= 0 ? 'var(--accent-primary)' : 'var(--danger)', icon: '⚖️' },
        ].map(stat => (
          <div key={stat.label} className="glass-card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '1.5rem' }}>{stat.icon}</span>
            <div>
              <div style={{ fontSize: '1.4rem', fontWeight: 700, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} style={{
              padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)',
              border: '1px solid', cursor: 'pointer', fontSize: '0.85rem', fontFamily: 'inherit',
              fontWeight: category === cat ? 600 : 400,
              borderColor: category === cat ? 'var(--accent-primary)' : 'var(--border)',
              background: category === cat ? 'rgba(16,185,129,0.15)' : 'var(--bg-secondary)',
              color: category === cat ? 'var(--accent-primary)' : 'var(--text-secondary)',
              transition: 'all 0.15s',
            }}>
              {cat}
            </button>
          ))}
        </div>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>🔍</span>
          <input
            type="text"
            placeholder="Filter list..."
            value={localQuery}
            onChange={e => setLocalQuery(e.target.value)}
            style={{
              paddingLeft: '2rem', paddingRight: '1rem', paddingTop: '0.4rem', paddingBottom: '0.4rem',
              background: 'var(--bg-secondary)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-full)', color: 'var(--text-primary)', fontSize: '0.85rem',
              outline: 'none', fontFamily: 'inherit', width: '180px'
            }}
          />
        </div>
      </div>

      {/* Stock Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
        {filtered.map(stock => (
          <Link to={`/asset/${stock.symbol}${stock.type === 'crypto' ? '?type=crypto' : ''}`} key={stock.symbol}>
            <div className="glass-card" style={{
              padding: '1.5rem', cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              border: stock.type === 'crypto' ? '1px solid rgba(16,185,129,0.25)' : '1px solid rgba(255,255,255,0.07)',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = ''; }}
            >
              <div className="flex justify-between items-start" style={{ marginBottom: '1rem' }}>
                <div>
                  <h3 className="font-bold text-lg">{stock.symbol}</h3>
                  <p className="text-sm text-muted">{stock.name}</p>
                </div>
                <div style={{
                  padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', fontSize: '0.65rem', fontWeight: 600,
                  background: stock.type === 'crypto' ? 'rgba(16,185,129,0.2)' : 'rgba(148,163,184,0.15)',
                  color: stock.type === 'crypto' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                }}>
                  {stock.type === 'crypto' ? '🔗 CRYPTO' : '📊 STOCK'}
                </div>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-xl font-bold">${stock.price.toFixed(2)}</span>
                <span style={{
                  fontSize: '0.85rem', fontWeight: 600, padding: '0.2rem 0.6rem', borderRadius: '6px',
                  color: stock.change >= 0 ? 'var(--accent-primary)' : 'var(--danger)',
                  background: stock.change >= 0 ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                }}>
                  {stock.change >= 0 ? '▲' : '▼'} {Math.abs(stock.change)}%
                </span>
              </div>
            </div>
          </Link>
        ))}

        {/* GCC Web3 Card */}
        {(category === 'All' || category === 'Crypto') && !localQuery && (
          <Link to="/asset/GCC?type=crypto">
            <div className="glass-card" style={{
              padding: '1.5rem', cursor: 'pointer',
              border: '1px solid var(--accent-primary)',
              background: 'rgba(16,185,129,0.05)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(16,185,129,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = ''; }}
            >
              <div className="flex justify-between items-start" style={{ marginBottom: '1rem' }}>
                <div>
                  <h3 className="font-bold text-lg">GCC</h3>
                  <p className="text-sm text-muted">Groww Crypto Coin</p>
                </div>
                <div style={{
                  padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', fontSize: '0.65rem', fontWeight: 600,
                  background: 'rgba(16,185,129,0.2)', color: 'var(--accent-primary)',
                }}>🔗 WEB3</div>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-xl font-bold">~ 0.001 ETH</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-primary)' }}>On-Chain</span>
              </div>
            </div>
          </Link>
        )}

        {filtered.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
            No assets found matching "{localQuery}"
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
