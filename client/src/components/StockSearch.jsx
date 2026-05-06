import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function StockSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const debounceRef = useRef(null);

  const search = useCallback(async (q) => {
    if (!q.trim()) { setResults([]); setOpen(false); return; }
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/market/search?q=${encodeURIComponent(q)}`);
      setResults(res.data);
      setOpen(true);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(query), 300);
    return () => clearTimeout(debounceRef.current);
  }, [query, search]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSelect = (symbol, type) => {
    setQuery('');
    setOpen(false);
    navigate(`/asset/${symbol}${type === 'crypto' ? '?type=crypto' : ''}`);
  };

  const handleKeyDown = (e) => {
    if (!open) return;
    if (e.key === 'ArrowDown') setActiveIdx(i => Math.min(i + 1, results.length - 1));
    if (e.key === 'ArrowUp') setActiveIdx(i => Math.max(i - 1, 0));
    if (e.key === 'Enter' && results[activeIdx]) {
      handleSelect(results[activeIdx].symbol, results[activeIdx].type);
    }
    if (e.key === 'Escape') { setOpen(false); setActiveIdx(-1); }
  };

  return (
    <div ref={wrapperRef} style={{ position: 'relative', width: '260px' }}>
      <div style={{ position: 'relative' }}>
        <span style={{
          position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)',
          color: 'var(--text-secondary)', fontSize: '0.9rem', pointerEvents: 'none'
        }}>🔍</span>
        <input
          id="stock-search-input"
          type="text"
          value={query}
          onChange={e => { setQuery(e.target.value); setActiveIdx(-1); }}
          onKeyDown={handleKeyDown}
          onFocus={() => query && results.length && setOpen(true)}
          placeholder="Search stocks, crypto..."
          style={{
            width: '100%',
            padding: '0.5rem 1rem 0.5rem 2rem',
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-full)',
            color: 'var(--text-primary)',
            fontSize: '0.85rem',
            outline: 'none',
            transition: 'border-color 0.2s',
            fontFamily: 'inherit',
          }}
          onFocusCapture={e => e.target.style.borderColor = 'var(--accent-primary)'}
          onBlurCapture={e => e.target.style.borderColor = 'var(--border)'}
          autoComplete="off"
        />
        {loading && (
          <span style={{
            position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
            width: '12px', height: '12px', border: '2px solid var(--accent-primary)',
            borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 0.6s linear infinite'
          }} />
        )}
      </div>

      {open && results.length > 0 && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0,
          background: 'var(--bg-secondary)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          zIndex: 1000, overflow: 'hidden',
        }}>
          {results.map((stock, idx) => (
            <div
              key={stock.symbol}
              onClick={() => handleSelect(stock.symbol, stock.type)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '0.65rem 1rem', cursor: 'pointer',
                background: idx === activeIdx ? 'var(--bg-tertiary)' : 'transparent',
                borderBottom: idx < results.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                transition: 'background 0.15s',
              }}
              onMouseEnter={() => setActiveIdx(idx)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '8px', flexShrink: 0,
                  background: stock.type === 'crypto' ? 'rgba(16,185,129,0.2)' : 'rgba(148,163,184,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.65rem', fontWeight: 700, color: stock.type === 'crypto' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                }}>
                  {stock.symbol.slice(0, 3)}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{stock.symbol}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{stock.name}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>${stock.price.toFixed(2)}</div>
                <div style={{ fontSize: '0.7rem', color: stock.change >= 0 ? 'var(--accent-primary)' : 'var(--danger)' }}>
                  {stock.change >= 0 ? '+' : ''}{stock.change}%
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {open && query && results.length === 0 && !loading && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0,
          background: 'var(--bg-secondary)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)', padding: '1rem',
          textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem',
          zIndex: 1000,
        }}>
          No results for "{query}"
        </div>
      )}
    </div>
  );
}

export default StockSearch;
