import React from 'react';
import Chart from 'react-apexcharts';

const options = {
  chart: {
    type: 'candlestick',
    height: 350,
    background: 'transparent',
    toolbar: { show: false },
    animations: { enabled: true }
  },
  theme: { mode: 'dark' },
  xaxis: {
    type: 'datetime',
    labels: { style: { colors: 'var(--text-secondary)', fontSize: '10px' } },
    axisBorder: { show: false },
    axisTicks: { show: false }
  },
  yaxis: {
    tooltip: { enabled: true },
    labels: { style: { colors: 'var(--text-secondary)', fontSize: '10px' } }
  },
  grid: { borderColor: 'rgba(255,255,255,0.05)' },
  plotOptions: {
    candlestick: {
      colors: { upward: 'var(--accent-primary)', downward: 'var(--danger)' }
    }
  }
};

function CandleChart({ symbol, history = [] }) {
  // Map history to OHLC format
  // Since we only have 'price', we'll generate mock OHLC for display
  const seriesData = history.map(point => {
    const base = point.price;
    return {
      x: new Date(point.date).getTime(),
      y: [
        base - (Math.random() * 2), // Open
        base + (Math.random() * 5), // High
        base - (Math.random() * 5), // Low
        base + (Math.random() * 2)  // Close
      ]
    };
  });

  const series = [{ data: seriesData }];

  return (
    <div className="glass-card" style={{ padding: '1rem', border: 'none', background: 'rgba(30, 41, 59, 0.4)' }}>
      <Chart options={options} series={series} type="candlestick" height={300} />
    </div>
  );
}

export default CandleChart;
