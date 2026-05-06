import React from 'react';
import Chart from 'react-apexcharts';

const LineChart = ({ data = [], color = 'var(--accent-primary)', height = 300 }) => {
  const options = {
    chart: {
      type: 'line',
      height: height,
      toolbar: { show: false },
      background: 'transparent',
      zoom: { enabled: false },
      sparkline: { enabled: false },
    },
    colors: [color],
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 3 },
    grid: {
      borderColor: 'rgba(255, 255, 255, 0.05)',
      strokeDashArray: 4,
      xaxis: { lines: { show: true } },
      yaxis: { lines: { show: true } },
    },
    tooltip: {
      theme: 'dark',
      x: { format: 'dd MMM' },
      y: { formatter: (val) => `$${val.toFixed(2)}` }
    },
    xaxis: {
      type: 'datetime',
      labels: { style: { colors: 'var(--text-secondary)', fontSize: '10px' } },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: { style: { colors: 'var(--text-secondary)', fontSize: '10px' } },
    },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        type: 'vertical',
        shadeIntensity: 0.5,
        gradientToColors: [color],
        inverseColors: true,
        opacityFrom: 0.5,
        opacityTo: 0.1,
        stops: [0, 100]
      }
    }
  };

  const series = [{
    name: 'Price',
    data: data.map(item => ({ x: new Date(item.date).getTime(), y: item.price }))
  }];

  return (
    <div className="line-chart-container">
      <Chart options={options} series={series} type="area" height={height} />
    </div>
  );
};

export default LineChart;
