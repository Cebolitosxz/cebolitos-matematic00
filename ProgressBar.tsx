"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
  color?: "amber" | "green" | "blue" | "purple";
}

const colorMap = {
  amber: "bg-amber-500",
  green: "bg-green-500",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
};

export default function ProgressBar({
  current,
  total,
  label,
  color = "amber",
}: ProgressBarProps) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-sm font-medium mb-1">
          <span className="text-slate-600 dark:text-slate-300">{label}</span>
          <span className="text-slate-500 dark:text-slate-400">{pct}%</span>
        </div>
      )}
      <div className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorMap[color]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
        {current} de {total}
      </div>
    </div>
  );
}
