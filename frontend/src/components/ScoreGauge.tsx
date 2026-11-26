import React from 'react';

interface ScoreGaugeProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  subtitle?: string;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({
  score,
  size = 180,
  strokeWidth = 14,
  label = "Quality Score",
  subtitle = "AI-estimated benchmark"
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (Math.min(100, Math.max(0, score)) / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 85) return { stroke: '#10B981', bg: 'text-emerald-500', pill: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    if (s >= 75) return { stroke: '#0284C7', bg: 'text-sky-600', pill: 'bg-sky-50 text-sky-700 border-sky-200' };
    if (s >= 60) return { stroke: '#F59E0B', bg: 'text-amber-500', pill: 'bg-amber-50 text-amber-700 border-amber-200' };
    return { stroke: '#EF4444', bg: 'text-rose-500', pill: 'bg-rose-50 text-rose-700 border-rose-200' };
  };

  const colorInfo = getColor(score);

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="transition-all"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={colorInfo.stroke}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className={`text-4xl font-extrabold tracking-tight ${colorInfo.bg}`}>
            {score}
          </span>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            / 100
          </span>
        </div>
      </div>

      <div className="mt-3">
        <h4 className="text-sm font-bold text-slate-800">{label}</h4>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
};
