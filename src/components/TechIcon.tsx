import type { IconType } from "react-icons";
import {
  SiBootstrap,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiPython,
} from "react-icons/si";
import { Code2, Gauge, MonitorSmartphone, ShieldCheck, TrendingUp } from "lucide-react";

export type TechKey =
  | "php"
  | "laravel"
  | "mysql"
  | "python"
  | "html"
  | "css"
  | "js"
  | "jquery"
  | "bootstrap"
  | "git"
  | "github"
  | "clean"
  | "security"
  | "performance"
  | "scalability"
  | "responsive";

type TechEntry = {
  Icon: IconType;
  color: string;
};

const TECH: Record<TechKey, TechEntry> = {
  php: { Icon: SiPhp, color: "#8892bf" },
  laravel: { Icon: SiLaravel, color: "#ff5a4e" },
  mysql: { Icon: SiMysql, color: "#5d9cbf" },
  python: { Icon: SiPython, color: "#ffc845" },
  html: { Icon: SiHtml5, color: "#f16529" },
  css: { Icon: SiCss, color: "#2e8bc0" },
  js: { Icon: SiJavascript, color: "#e8b400" },
  jquery: { Icon: SiJquery, color: "#2d8fd5" },
  bootstrap: { Icon: SiBootstrap, color: "#9a6fe0" },
  git: { Icon: SiGit, color: "#f1502f" },
  github: { Icon: SiGithub, color: "currentColor" },
  clean: { Icon: Code2, color: "var(--brand)" },
  security: { Icon: ShieldCheck, color: "var(--accent)" },
  performance: { Icon: Gauge, color: "var(--mint)" },
  scalability: { Icon: TrendingUp, color: "var(--highlight)" },
  responsive: { Icon: MonitorSmartphone, color: "var(--violet)" },
};

interface TechIconProps {
  tech: TechKey;
  size?: number;
  className?: string;
}

/** Decorative brand icon for a technology or engineering practice. */
export function TechIcon({ tech, size = 16, className }: TechIconProps) {
  const { Icon, color } = TECH[tech];
  return (
    <span
      className={className}
      style={{ color, display: "inline-flex", flex: "none" }}
      aria-hidden="true"
    >
      <Icon size={size} />
    </span>
  );
}
