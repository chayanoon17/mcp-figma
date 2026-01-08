'use client';

export default function OrderStatsChart() {
  return (
    <div className="bg-white rounded-lg p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm text-black font-normal">Order</h3>
          <p className="text-xl text-black font-medium mt-1">2.568</p>
          <div className="flex items-center gap-2 mt-2">
            <ArrowDownIcon />
            <span className="text-xs text-accent-green font-bold">2.1% vs last week</span>
          </div>
          <p className="text-[13px] text-black/50 mt-2">Sales from 1-6 Dec, 2020</p>
        </div>
        <button className="px-4 py-2 border border-border-card rounded-md text-xs text-primary font-medium shadow-sm hover:bg-gray-50 transition-colors">
          View Report
        </button>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="text-xs text-black/70">Last 6 days</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gray-chart" />
          <span className="text-xs text-black/70">Last Week</span>
        </div>
      </div>

      {/* Line Chart */}
      <div className="relative h-[150px]">
        {/* Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border-t border-dashed border-gray-line" />
          ))}
          <div className="border-t border-gray-line" />
        </div>

        {/* SVG Lines */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          {/* Gray line (Last Week) */}
          <path
            d="M0,100 Q50,80 100,90 T200,70 T300,85 T400,75"
            fill="none"
            stroke="#E6E8EC"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
          {/* Primary line (Last 6 days) */}
          <path
            d="M0,80 Q50,60 100,70 T200,40 T300,55 T400,30"
            fill="none"
            stroke="#5A6ACF"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* X-axis labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[11px] text-gray-text/50 pt-2">
          {['01', '02', '03', '04', '05', '06'].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArrowDownIcon() {
  return (
    <svg width="8" height="10" viewBox="0 0 8 10" fill="none">
      <path d="M4 1V9M4 9L1 6M4 9L7 6" stroke="#32D16D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

