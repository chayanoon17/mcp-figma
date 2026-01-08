'use client';

const barData = [
  { day: '01', primary: 90, secondary: 50 },
  { day: '02', primary: 70, secondary: 90 },
  { day: '03', primary: 80, secondary: 40 },
  { day: '04', primary: 60, secondary: 80 },
  { day: '05', primary: 100, secondary: 70 },
  { day: '06', primary: 110, secondary: 50 },
  { day: '07', primary: 90, secondary: 50 },
  { day: '08', primary: 70, secondary: 90 },
  { day: '09', primary: 80, secondary: 40 },
  { day: '10', primary: 60, secondary: 80 },
  { day: '11', primary: 100, secondary: 70 },
  { day: '12', primary: 110, secondary: 50 },
];

export default function RevenueChart() {
  const maxHeight = 120;

  return (
    <div className="bg-white rounded-lg p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-sm text-black font-normal">Revenue</h3>
          <p className="text-xl text-black font-medium mt-1">IDR 7.852.000</p>
          <div className="flex items-center gap-2 mt-2">
            <ArrowUpIcon />
            <span className="text-xs text-accent-green font-bold">2.1% vs last week</span>
          </div>
          <p className="text-[13px] text-black/50 mt-2">Sales from 1-12 Dec, 2020</p>
        </div>
        <button className="px-4 py-2 border border-border-card rounded-md text-xs text-primary font-medium shadow-sm hover:bg-gray-50 transition-colors">
          View Report
        </button>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mb-6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="text-xs text-black/70">Last 6 days</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gray-chart" />
          <span className="text-xs text-black/70">Last Week</span>
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        {/* Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border-t border-dashed border-gray-line" />
          ))}
          <div className="border-t border-gray-line" />
        </div>

        {/* Bars */}
        <div className="flex items-end justify-between gap-2 h-[140px] relative z-10 pt-4">
          {barData.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-1 flex-1">
              <div className="flex gap-1 items-end">
                <div
                  className="w-2 bg-primary rounded-sm transition-all hover:opacity-80"
                  style={{ height: `${item.primary}px` }}
                />
                <div
                  className="w-2 bg-border-chart rounded-sm transition-all hover:opacity-80"
                  style={{ height: `${item.secondary}px` }}
                />
              </div>
              <span className="text-[11px] text-gray-text/50 mt-2">{item.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArrowUpIcon() {
  return (
    <svg width="8" height="10" viewBox="0 0 8 10" fill="none">
      <path d="M4 9V1M4 1L1 4M4 1L7 4" stroke="#32D16D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

