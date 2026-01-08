'use client';

export default function OrderTimeChart() {
  return (
    <div className="bg-white rounded-lg p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="text-sm text-black font-normal">Order Time</h3>
          <p className="text-[13px] text-black/50 mt-1">From 1-6 Dec, 2020</p>
        </div>
        <button className="px-4 py-2 border border-border-card rounded-md text-xs text-primary font-medium shadow-sm hover:bg-gray-50 transition-colors">
          View Report
        </button>
      </div>

      {/* Chart with Info */}
      <div className="relative flex items-center justify-center mt-4">
        {/* Donut Chart */}
        <svg width="124" height="124" viewBox="0 0 124 124" className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="62"
            cy="62"
            r="50"
            fill="none"
            stroke="#DEE1F4"
            strokeWidth="24"
          />
          {/* Morning - 28% (light purple) */}
          <circle
            cx="62"
            cy="62"
            r="50"
            fill="none"
            stroke="#C7CEFF"
            strokeWidth="24"
            strokeDasharray={`${0.28 * 314} 314`}
            strokeDashoffset="0"
          />
          {/* Evening - 32% (medium purple) */}
          <circle
            cx="62"
            cy="62"
            r="50"
            fill="none"
            stroke="#8593ED"
            strokeWidth="24"
            strokeDasharray={`${0.32 * 314} 314`}
            strokeDashoffset={`${-0.28 * 314}`}
          />
          {/* Afternoon - 40% (primary purple) */}
          <circle
            cx="62"
            cy="62"
            r="50"
            fill="none"
            stroke="#5A6ACF"
            strokeWidth="24"
            strokeDasharray={`${0.40 * 314} 314`}
            strokeDashoffset={`${-0.60 * 314}`}
          />
        </svg>

        {/* Info Tooltip */}
        <div className="absolute right-0 top-0 bg-[#37375C] rounded-md px-4 py-3 text-white">
          <p className="text-xs font-medium">Afternoon</p>
          <p className="text-[12px] opacity-50 mt-1">1pm - 4pm</p>
          <p className="text-base font-medium mt-2">1.890 orders</p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="text-xs text-black/70 font-medium">Afternoon</span>
          <span className="text-xs text-black/70 ml-1">40%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary-lighter" />
          <span className="text-xs text-black/70 font-medium">Evening</span>
          <span className="text-xs text-black/70 ml-1">32%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary-lightest" />
          <span className="text-xs text-black/70 font-medium">Morning</span>
          <span className="text-xs text-black/70 ml-1">28%</span>
        </div>
      </div>
    </div>
  );
}

