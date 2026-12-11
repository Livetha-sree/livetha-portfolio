import {
  AppWindow,
  BarChart3,
  Boxes,
  Circle,
  Code2,
  Database,
  DatabaseZap,
  Filter,
  GitBranch,
  Github,
  Globe,
  Grid3x3,
  LineChart,
  NotebookPen,
  PieChart,
  Scale,
  Search,
  Sheet,
  Sigma,
  SlidersHorizontal,
  Spline,
  SquareCode,
  Table2,
  Tags,
  Trees,
  TrendingUp,
  Zap,
} from "lucide-react";

const icons = {
  AppWindow,
  BarChart3,
  Boxes,
  Code2,
  Database,
  DatabaseZap,
  Filter,
  GitBranch,
  Github,
  Globe,
  Grid3x3,
  LineChart,
  NotebookPen,
  PieChart,
  Scale,
  Search,
  Sheet,
  Sigma,
  SlidersHorizontal,
  Spline,
  SquareCode,
  Table2,
  Tags,
  Trees,
  TrendingUp,
  Zap,
};

export default function SkillCard({ name, icon, prominent = false }) {
  const Icon = icons[icon] || Circle;

  return (
    <article
      className={`flex h-full items-center gap-3 rounded-2xl border border-line bg-card shadow-card transition-all duration-200 hover:border-accent/50 hover:shadow-card-hover ${
        prominent ? "p-4" : "p-3"
      }`}
    >
      <span
        className={`grid shrink-0 place-items-center rounded-xl bg-chip text-accent ${
          prominent ? "h-11 w-11" : "h-10 w-10"
        }`}
      >
        <Icon size={prominent ? 20 : 18} aria-hidden="true" />
      </span>
      <h3 className={`font-medium text-ink ${prominent ? "text-base" : "text-sm"}`}>{name}</h3>
    </article>
  );
}
