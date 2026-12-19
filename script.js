// Data: Statistics Canada infographic 11-627-M2025016 (yearly shares, brand split),
// Table 18-10-0005-01 (Food CPI, annual average, 2002=100), and the Narrative Research /
// Logit Group survey (February 2024).
const INK = '#2e1f17', MUTED = '#6f5848', GRID = '#e6d9c8';
const CHOC = '#3b2418', BROWN = '#7b4a2d', CARAMEL = '#b9824f', TAN = '#d9b48f';

Chart.defaults.font.family = '"Instrument Sans", Arial, sans-serif';
Chart.defaults.font.size = 14;
Chart.defaults.color = MUTED;
Chart.defaults.plugins.tooltip.backgroundColor = CHOC;
Chart.defaults.plugins.tooltip.padding = 10;

// Prints each bar's value above it
const barLabels = {
  id: 'barLabels',
  afterDatasetsDraw(chart, args, opts) {
    if (!opts || !opts.format) return;
    const ctx = chart.ctx;
    chart.getDatasetMeta(0).data.forEach((bar, i) => {
      ctx.save();
      ctx.fillStyle = INK;
      ctx.font = '600 17px "Instrument Sans", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(opts.format(chart.data.datasets[0].data[i]), bar.x, bar.y - 8);
      ctx.restore();
    });
  }
};

// Prints the first and last value of the line
const endLabels = {
  id: 'endLabels',
  afterDatasetsDraw(chart) {
    const pts = chart.getDatasetMeta(0).data;
    const vals = chart.data.datasets[0].data;
    [0, pts.length - 1].forEach(i => {
      const ctx = chart.ctx;
      ctx.save();
      ctx.fillStyle = INK;
      ctx.font = '600 17px "Instrument Sans", Arial, sans-serif';
      ctx.textAlign = i === 0 ? 'left' : 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText(vals[i].toFixed(1), pts[i].x + (i === 0 ? -4 : 4), pts[i].y - 12);
      ctx.restore();
    });
  }
};

// Prints the big share in the middle of the doughnut
const centerText = {
  id: 'centerText',
  afterDraw(chart) {
    const { ctx, chartArea: a } = chart;
    const x = (a.left + a.right) / 2, y = (a.top + a.bottom) / 2;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = CHOC;
    ctx.font = '400 54px "Instrument Serif", Georgia, serif';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('77.6%', x, y + 6);
    ctx.fillStyle = MUTED;
    ctx.font = '400 15px "Instrument Sans", Arial, sans-serif';
    ctx.fillText('name brands', x, y + 30);
    ctx.restore();
  }
};

const pct = v => v + '%';
const noGridX = { grid: { display: false }, border: { color: GRID } };
const gridY = { grid: { color: GRID }, border: { display: false } };

// 1. Share of quantity adjustments by year
new Chart(document.getElementById('years'), {
  type: 'bar',
  plugins: [barLabels],
  data: {
    labels: ['2021', '2022', '2023'],
    datasets: [{ data: [24.4, 49.5, 26.2], backgroundColor: [TAN, BROWN, TAN], borderRadius: 6, maxBarThickness: 120 }]
  },
  options: {
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, barLabels: { format: v => v + '%' },
      tooltip: { callbacks: { label: c => c.parsed.y + '% of adjustments' } } },
    scales: { x: noGridX, y: { ...gridY, min: 0, max: 60, ticks: { stepSize: 15, callback: pct } } }
  }
});

// 2. Name brands vs house brands
new Chart(document.getElementById('brands'), {
  type: 'doughnut',
  plugins: [centerText],
  data: {
    labels: ['Name brands', 'House brands'],
    datasets: [{ data: [77.6, 22.4], backgroundColor: [BROWN, TAN], borderColor: '#fbf7f1', borderWidth: 4 }]
  },
  options: {
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: { legend: { position: 'bottom', labels: { boxWidth: 14, boxHeight: 14, padding: 18, color: INK } },
      tooltip: { callbacks: { label: c => ' ' + c.label + ': ' + c.parsed + '%' } } }
  }
});

// 3. Food CPI, annual average, 2002 = 100
new Chart(document.getElementById('cpi'), {
  type: 'line',
  plugins: [endLabels],
  data: {
    labels: ['2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
    datasets: [{
      data: [142.6, 142.7, 145.3, 150.2, 153.7, 157.5, 171.5, 184.3, 189.3, 195.3],
      borderColor: BROWN, backgroundColor: 'rgba(185,130,79,.18)', fill: true,
      borderWidth: 3, pointRadius: 4, pointBackgroundColor: BROWN, tension: 0
    }]
  },
  options: {
    maintainAspectRatio: false,
    layout: { padding: { top: 28, left: 8, right: 16 } },
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ' Food CPI: ' + c.parsed.y } } },
    scales: { x: noGridX, y: { ...gridY, min: 120, max: 200, ticks: { stepSize: 20 } } }
  }
});

// 4. Survey results
new Chart(document.getElementById('survey'), {
  type: 'bar',
  plugins: [barLabels],
  data: {
    labels: [['Noticed', 'shrinkflation'], ['Want size changes', 'shown on packaging']],
    datasets: [{ data: [75, 68], backgroundColor: [BROWN, CARAMEL], borderRadius: 6, maxBarThickness: 140 }]
  },
  options: {
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, barLabels: { format: v => v + '%' },
      tooltip: { callbacks: { label: c => c.parsed.y + '% of Canadians surveyed' } } },
    scales: { x: { ...noGridX, ticks: { maxRotation: 0 } }, y: { ...gridY, min: 0, max: 100, ticks: { stepSize: 25, callback: pct } } }
  }
});