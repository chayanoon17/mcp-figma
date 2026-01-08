'use client';

const ratings = [
  { label: 'Hygiene', value: 85, color: '#6463D6', size: 'small' },
  { label: 'Food Taste', value: 85, color: '#F99C30', size: 'medium' },
  { label: 'Packaging', value: 92, color: '#2FBFDE', size: 'large' },
];

export default function RatingGauges() {
  return (
    <div className="bg-white rounded-lg p-6">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-sm text-black font-normal">Your Rating</h3>
        <p className="text-xs text-black/50 mt-1">Lorem ipsum dolor sit amet, consectetur</p>
      </div>

      {/* Gauges */}
      <div className="relative h-[220px] flex items-end justify-center">
        {/* Packaging (largest, back) */}
        <div className="absolute bottom-0 left-2">
          <CircularGauge
            value={92}
            label="Packaging"
            color="#2FBFDE"
            size={126}
            strokeWidth={12}
          />
        </div>

        {/* Hygiene (smallest, front-left) */}
        <div className="absolute bottom-[60px] left-[58px]">
          <CircularGauge
            value={85}
            label="Hygiene"
            color="#6463D6"
            size={107}
            strokeWidth={10}
          />
        </div>

        {/* Food Taste (medium, front-right) */}
        <div className="absolute bottom-[20px] right-0">
          <CircularGauge
            value={85}
            label="Food Taste"
            color="#F99C30"
            size={174}
            strokeWidth={14}
          />
        </div>
      </div>
    </div>
  );
}

interface CircularGaugeProps {
  value: number;
  label: string;
  color: string;
  size: number;
  strokeWidth: number;
}

function CircularGauge({ value, label, color, size, strokeWidth }: CircularGaugeProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;
  const fontSize = size < 120 ? 'text-lg' : size < 150 ? 'text-2xl' : 'text-3xl';
  const labelSize = size < 120 ? 'text-[10px]' : 'text-xs';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`${color}20`}
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000"
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`${fontSize} font-normal text-white`}>{value}%</span>
        <span className={`${labelSize} text-white mt-1`}>{label}</span>
      </div>
      {/* Background fill for text visibility */}
      <div
        className="absolute inset-0 rounded-full -z-10"
        style={{
          background: `${color}E6`,
          margin: strokeWidth,
        }}
      />
    </div>
  );
}

