import React from 'react';
import Chart from 'react-apexcharts';

const options = {
  chart: {
    type: 'area',
    height: 350,
    background: 'transparent',
    toolbar: { show: false },
    zoom: { enabled: false }
  },
  colors: ['#10b981'],
  fill: {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.4,
      opacityTo: 0,
      stops: [0, 90, 100]
    }
  },
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth', width: 2 },
  theme: { mode: 'dark' },
  xaxis: {
    type: 'datetime',
    labels: { style: { colors: 'var(--text-secondary)', fontSize: '10px' } },
    axisBorder: { show: false },
    axisTicks: { show: false }
  },
  yaxis: {
    labels: { style: { colors: 'var(--text-secondary)', fontSize: '10px' } }
  },
  grid: { borderColor: 'rgba(255,255,255,0.05)' },
  tooltip: { theme: 'dark', x: { format: 'dd MMM' } }
};

function PortfolioChart({ data = [] }) {
  const series = [{
    name: 'Total Value',
    data: data.map(d => [new Date(d.date).getTime(), d.value])
  }];

  return (
    <div className="glass-card" style={{ padding: '1rem', border: 'none', background: 'rgba(30, 41, 59, 0.3)' }}>
      <Chart options={options} series={series} type="area" height={250} />
    </div>
  );
}

export default PortfolioChart;
