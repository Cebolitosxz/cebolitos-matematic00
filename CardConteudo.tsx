import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface CardConteudoProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
  color?: "amber" | "blue" | "green" | "purple" | "red";
}

const colorMap = {
  amber: {
    icon: "bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400",
    badge: "bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300",
    hover: "hover:border-amber-400 dark:hover:border-amber-500",
  },
  blue: {
    icon: "bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400",
    badge: "bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300",
    hover: "hover:border-blue-400 dark:hover:border-blue-500",
  },
  green: {
    icon: "bg-green-100 dark:bg-green-950/50 text-green-600 dark:text-green-400",
    badge: "bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-300",
    hover: "hover:border-green-400 dark:hover:border-green-500",
  },
  purple: {
    icon: "bg-purple-100 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400",
    badge: "bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300",
    hover: "hover:border-purple-400 dark:hover:border-purple-500",
  },
  red: {
    icon: "bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400",
    badge: "bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-300",
    hover: "hover:border-red-400 dark:hover:border-red-500",
  },
};

export default function CardConteudo({
  href,
  icon: Icon,
  title,
  description,
  badge,
  color = "amber",
}: CardConteudoProps) {
  const c = colorMap[color];

  return (
    <Link href={href}>
      <div
        className={`card p-6 cursor-pointer border-2 border-transparent
                    ${c.hover} hover:shadow-lg hover:-translate-y-1 transition-all duration-200`}
      >
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${c.icon}`}>
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">
                {title}
              </h3>
              {badge && (
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.badge}`}>
                  {badge}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
