import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useWeb3 } from '../context/Web3Context';
import { ethers } from 'ethers';

// Example ABI for the exchange (minimum required for buy/sell)
const exchangeABI = [
  "function buyTokens() public payable",
  "function sellTokens(uint256 _amount) public"
];
// Address would come from deploy script
const EXCHANGE_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"; // Placeholder, normally we use env

import { useNotification } from '../context/NotificationContext';
import CandleChart from '../components/CandleChart';
import LineChart from '../components/LineChart';
import { BarChart3, LineChart as LineIcon } from 'lucide-react';

function AssetDetails() {
  const { symbol } = useParams();
  const [searchParams] = useSearchParams();
  const type = searchParams.get('type') || 'stock';
  
  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState('');
  const [chartType, setChartType] = useState('candle');
  
  const { currentUser, updateBalance } = useAuth();
  const { provider, signer } = useWeb3();
  const { notify } = useNotification();

  useEffect(() => {
    if (type === 'crypto') {
      // Mock crypto data setup
      setAsset({
        symbol: 'GCC',
        name: 'Groww Crypto Coin',
        price: '0.001', // ETH equivalent
        history: Array.from({ length: 30 }).map((_, i) => ({
          date: new Date(Date.now() - (30 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          price: 0.001 + (Math.random() * 0.0002 - 0.0001)
        }))
      });
      setLoading(false);
      return;
    }

    const fetchAsset = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/market/stocks/${symbol}`);
        setAsset(res.data);
      } catch (err) {
        console.error("Failed to fetch asset", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAsset();
  }, [symbol, type]);

  const handleBuy = async () => {
    if (!currentUser && type === 'stock') {
      notify("Please login to buy stocks.", "error");
      return;
    }
    if (!quantity || isNaN(quantity) || quantity <= 0) return;

    if (type === 'crypto') {
      if (!signer) {
        notify("Please connect MetaMask first.", "error");
        return;
      }
      try {
        const contract = new ethers.Contract(EXCHANGE_ADDRESS, exchangeABI, signer);
        const ethAmount = ethers.parseEther((Number(quantity) * Number(asset.price)).toString());
        const tx = await contract.buyTokens({ value: ethAmount });
        await tx.wait();
        notify(`Successfully bought ${quantity} GCC tokens on Web3!`);
      } catch (err) {
        console.error(err);
        notify("Transaction failed!", "error");
      }
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/portfolio/buy', {
        symbol: asset.symbol,
        type: 'stock',
        quantity: Number(quantity),
        price: asset.price
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      updateBalance(res.data.balance);
      notify(`Successfully bought ${quantity} shares of ${asset.symbol}`);
      setQuantity('');
    } catch (err) {
      notify(err.response?.data?.message || "Failed to buy stock", "error");
    }
  };

  const handleSell = async () => {
    if (!currentUser && type === 'stock') return;
    if (!quantity || isNaN(quantity) || quantity <= 0) return;

    if (type === 'crypto') {
      if (!signer) return notify("Please connect MetaMask.", "error");
      try {
        const contract = new ethers.Contract(EXCHANGE_ADDRESS, exchangeABI, signer);
        const tx = await contract.sellTokens(ethers.parseUnits(quantity, 18));
        await tx.wait();
        notify(`Successfully sold ${quantity} GCC tokens on Web3!`);
      } catch (err) {
        console.error(err);
        notify("Transaction failed!", "error");
      }
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/portfolio/sell', {
        symbol: asset.symbol,
        type: 'stock',
        quantity: Number(quantity),
        price: asset.price
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      updateBalance(res.data.balance);
      notify(`Successfully sold ${quantity} shares of ${asset.symbol}`);
      setQuantity('');
    } catch (err) {
      notify(err.response?.data?.message || "Failed to sell stock", "error");
    }
  };

  if (loading) return <div className="text-center mt-10">Loading asset data...</div>;
  if (!asset) return <div className="text-center mt-10">Asset not found.</div>;

  return (
    <div className="flex gap-6" style={{ flexWrap: 'wrap' }}>
      {/* Left Column: Chart */}
      <div className="glass-card" style={{ flex: '1 1 60%', padding: '2rem' }}>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-1">{asset.name} ({asset.symbol})</h1>
            <div className="text-2xl font-semibold">
              {type === 'crypto' ? 'ETH ' : '$'}{asset.price}
            </div>
          </div>
          <div className="flex gap-2 bg-black bg-opacity-20 p-1 rounded-lg">
            <button 
              onClick={() => setChartType('candle')}
              className={`p-2 rounded ${chartType === 'candle' ? 'bg-accent-primary text-white' : 'text-muted hover:text-white'}`}
              title="Candlestick Chart"
            >
              <BarChart3 size={18} />
            </button>
            <button 
              onClick={() => setChartType('line')}
              className={`p-2 rounded ${chartType === 'line' ? 'bg-accent-primary text-white' : 'text-muted hover:text-white'}`}
              title="Line Chart"
            >
              <LineIcon size={18} />
            </button>
          </div>
        </div>
        
        {chartType === 'candle' ? (
          <CandleChart symbol={asset.symbol} history={asset.history} />
        ) : (
          <LineChart data={asset.history || []} height={300} />
        )}
        <p className="text-sm text-muted mt-4 text-center">
          {chartType === 'candle' ? 'Live candlestick view (OHLC)' : 'Price performance over time'}
        </p>
      </div>

      {/* Right Column: Buy/Sell Widget */}
      <div className="glass-card" style={{ flex: '1 1 30%', padding: '2rem', height: 'fit-content' }}>
        <h3 className="text-xl font-bold mb-4">Trade {asset.symbol}</h3>
        
        <div className="mb-4">
          <label className="text-sm font-semibold mb-2 block">Quantity</label>
          <input 
            type="number" 
            className="input" 
            placeholder="0" 
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
          />
        </div>

        <div className="flex justify-between mb-6 text-sm">
          <span className="text-muted">Estimated Cost:</span>
          <span className="font-bold">
            {type === 'crypto' ? 'ETH ' : '$'}{quantity ? (quantity * asset.price).toFixed(6) : '0.00'}
          </span>
        </div>

        <div className="flex gap-4">
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleBuy}>Buy</button>
          <button className="btn btn-outline" style={{ flex: 1, color: 'white' }} onClick={handleSell}>Sell</button>
        </div>

        {type === 'crypto' && (
          <p className="text-xs text-muted mt-4 text-center">
            * Transactions will be processed on Web3 via MetaMask.
          </p>
        )}
      </div>
    </div>
  );
}

export default AssetDetails;
