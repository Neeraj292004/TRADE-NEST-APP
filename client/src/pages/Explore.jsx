import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { TrendingUp, Zap, Star, ShieldCheck, Globe, Rocket, Award } from 'lucide-react';

function Explore() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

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
  }, []);

  const topGainers = useMemo(() => [...stocks].sort((a, b) => b.change - a.change).slice(0, 4), [stocks]);
  const trendingCrypto = useMemo(() => stocks.filter(s => s.type === 'crypto').slice(0, 4), [stocks]);
  const blueChips = useMemo(() => stocks.filter(s => s.type === 'stock' && s.price > 500).slice(0, 4), [stocks]);

  if (loading) return <div className="text-center mt-20">Loading discovery...</div>;

  return (
    <div className="container py-8">
      <div className="mb-12 text-center">
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)',
          background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
          color: 'var(--accent-primary)', fontSize: '0.75rem', fontWeight: 600,
          marginBottom: '1rem'
        }}>
          <Rocket size={14} /> EXPLORE THE FUTURE OF TRADING
        </div>
        <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Discover New Markets 🔍
        </h1>
        <p className="text-muted max-w-2xl mx-auto">
          Explore trending assets, blue-chip stocks, and the next big crypto opportunities. 
          Real-time data at your fingertips.
        </p>
      </div>

      {/* Top Gainers */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="text-accent-primary" />
          <h2 className="text-xl font-bold">Top Gainers</h2>
        </div>
        <div className="grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem'
        }}>
          {topGainers.map(stock => (
            <AssetCard key={stock.symbol} stock={stock} />
          ))}
        </div>
      </section>

      {/* Trending Crypto */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <Zap className="text-yellow-400" color="#facc15" />
          <h2 className="text-xl font-bold">Trending Crypto</h2>
        </div>
        <div className="grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem'
        }}>
          {trendingCrypto.map(stock => (
            <AssetCard key={stock.symbol} stock={stock} />
          ))}
        </div>
      </section>

      {/* Blue Chips */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <ShieldCheck className="text-blue-400" color="#60a5fa" />
          <h2 className="text-xl font-bold">Blue Chip Stocks</h2>
        </div>
        <div className="grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem'
        }}>
          {blueChips.map(stock => (
            <AssetCard key={stock.symbol} stock={stock} />
          ))}
        </div>
      </section>
    </div>
  );
}

function AssetCard({ stock }) {
  const isPositive = stock.change >= 0;
  
  return (
    <Link to={`/asset/${stock.symbol}${stock.type === 'crypto' ? '?type=crypto' : ''}`}>
      <div className="glass-card p-6 h-full hover:-translate-y-2 transition-all duration-300 border-none relative overflow-hidden group" 
           style={{ background: 'rgba(30, 41, 59, 0.4)' }}>
        
        {/* Hover Gradient Effect */}
        <div style={{
          position: 'absolute', inset: 0, 
          background: `radial-gradient(circle at top right, ${isPositive ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)'}, transparent)`,
          opacity: 0, transition: 'opacity 0.3s'
        }} className="group-hover:opacity-100" />

        <div className="flex justify-between items-start mb-6 relative z-10">
          <div>
            <h3 className="font-bold text-xl group-hover:text-accent-primary transition-colors">{stock.symbol}</h3>
            <p className="text-xs text-muted mt-1 uppercase tracking-wider">{stock.name}</p>
          </div>
          <div style={{
            padding: '0.3rem 0.75rem', borderRadius: '8px', fontSize: '0.6rem', fontWeight: 700,
            background: stock.type === 'crypto' ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.05)',
            color: stock.type === 'crypto' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            border: `1px solid ${stock.type === 'crypto' ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.1)'}`
          }}>
            {stock.type.toUpperCase()}
          </div>
        </div>

        <div className="flex justify-between items-end relative z-10">
          <div>
            <div className="text-xs text-muted mb-1">Current Price</div>
            <span className="text-2xl font-bold">${stock.price.toLocaleString()}</span>
          </div>
          <div className="text-right">
            <span className={`text-sm font-bold flex items-center gap-1 ${isPositive ? 'text-success' : 'text-danger'}`}>
              {isPositive ? <TrendingUp size={14} /> : <TrendingUp size={14} style={{ transform: 'rotate(180deg)' }} />}
              {Math.abs(stock.change)}%
            </span>
            <div className="text-[10px] text-muted mt-1">24h Change</div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default Explore;
