import express from "express";

const router = express.Router();

// Expanded mock stock/crypto data
const stocksData = [
  // US Stocks
  { symbol: "AAPL",   name: "Apple Inc.",           price: 150.25, change: 1.2,  type: "stock" },
  { symbol: "TSLA",   name: "Tesla Inc.",            price: 720.50, change: -2.3, type: "stock" },
  { symbol: "GOOGL",  name: "Alphabet Inc.",         price: 2800.00,change: 0.8,  type: "stock" },
  { symbol: "AMZN",   name: "Amazon.com",            price: 3400.10,change: 1.5,  type: "stock" },
  { symbol: "MSFT",   name: "Microsoft Corp.",       price: 320.80, change: 0.9,  type: "stock" },
  { symbol: "NVDA",   name: "NVIDIA Corp.",          price: 820.45, change: 3.1,  type: "stock" },
  { symbol: "META",   name: "Meta Platforms",        price: 480.60, change: -0.7, type: "stock" },
  { symbol: "NFLX",   name: "Netflix Inc.",          price: 560.30, change: 1.8,  type: "stock" },
  { symbol: "AMD",    name: "Advanced Micro Devices",price: 162.90, change: 2.4,  type: "stock" },
  { symbol: "UBER",   name: "Uber Technologies",     price: 78.50,  change: -1.1, type: "stock" },
  // Indian Stocks
  { symbol: "RELIANCE",name: "Reliance Ind.",        price: 2400.50,change: -1.0, type: "stock" },
  { symbol: "TCS",    name: "Tata Consultancy",      price: 3500.25,change: 0.5,  type: "stock" },
  { symbol: "INFY",   name: "Infosys Ltd.",          price: 1480.00,change: 0.3,  type: "stock" },
  { symbol: "HDFC",   name: "HDFC Bank",             price: 1720.75,change: -0.4, type: "stock" },
  { symbol: "WIPRO",  name: "Wipro Ltd.",            price: 490.20, change: 0.7,  type: "stock" },
  { symbol: "LT",     name: "Larsen & Toubro",       price: 3210.00,change: 1.1,  type: "stock" },
  // Crypto
  { symbol: "BTC",    name: "Bitcoin",               price: 62400.00,change: 2.1, type: "crypto" },
  { symbol: "ETH",    name: "Ethereum",              price: 3400.00, change: 1.5, type: "crypto" },
  { symbol: "SOL",    name: "Solana",                price: 165.50,  change: -3.2,type: "crypto" },
  { symbol: "BNB",    name: "Binance Coin",          price: 590.00,  change: 0.6, type: "crypto" },
  { symbol: "ADA",    name: "Cardano",               price: 0.45,    change: -1.4,type: "crypto" },
  { symbol: "DOT",    name: "Polkadot",              price: 8.20,    change: 4.3, type: "crypto" },
];

// GET all stocks
router.get("/stocks", (req, res) => {
  try {
    res.json(stocksData);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET search stocks by query
router.get("/search", (req, res) => {
  try {
    const q = (req.query.q || "").toLowerCase().trim();
    if (!q) return res.json([]);

    const results = stocksData
      .filter(s =>
        s.symbol.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q)
      )
      .slice(0, 8); // limit to 8 results

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET single stock by symbol
router.get("/stocks/:symbol", (req, res) => {
  try {
    const stock = stocksData.find(s => s.symbol === req.params.symbol.toUpperCase());
    if (!stock) return res.status(404).json({ message: "Stock not found" });

    // Simulate realistic price history
    const history = Array.from({ length: 30 }).map((_, i) => ({
      date: new Date(Date.now() - (30 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      price: stock.price + (Math.random() * stock.price * 0.04 - stock.price * 0.02)
    }));

    res.json({ ...stock, history });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
