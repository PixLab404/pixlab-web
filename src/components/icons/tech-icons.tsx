import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTailwindcss,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiVercel,
} from "react-icons/si";
import type { IconType } from "react-icons";

export const techIconMap: Record<string, IconType> = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  nextjs: SiNextdotjs,
  nodejs: SiNodedotjs,
  tailwind: SiTailwindcss,
  postgresql: SiPostgresql,
  git: SiGit,
  github: SiGithub,
  vercel: SiVercel,
};
