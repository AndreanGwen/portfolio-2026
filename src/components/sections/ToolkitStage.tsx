"use client";

import type { CSSProperties, ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaGit, FaNodeJs, FaReact } from "react-icons/fa";
import {
  SiArduino,
  SiExpress,
  SiFigma,
  SiFramer,
  SiNestjs,
} from "react-icons/si";
import {
  TbBrandJavascript,
  TbBrandMongodb,
  TbBrandNextjs,
  TbBrandTailwind,
  TbBrandTypescript,
} from "react-icons/tb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projects, stackGroups } from "@/lib/portfolio-data";

const TOOL_COUNT = stackGroups.reduce(
  (total, group) => total + group.items.length,
  0
);

const ICONS: Record<string, IconType> = {
  react: FaReact,
  nextjs: TbBrandNextjs,
  javascript: TbBrandJavascript,
  typescript: TbBrandTypescript,
  tailwind: TbBrandTailwind,
  nodejs: FaNodeJs,
  express: SiExpress,
  mongodb: TbBrandMongodb,
  nestjs: SiNestjs,
  arduino: SiArduino,
  figma: SiFigma,
  framer: SiFramer,
  git: FaGit,
};

type ToolkitStageProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  lead: string;
};

export function ToolkitStage({
  id = "toolkit",
  eyebrow,
  title,
  lead,
}: ToolkitStageProps) {
  return (
    <section id={id} className="section toolkit">
      <span className="toolkit-glow" aria-hidden="true" />
      <div className="container-x">
        <div className="toolkit-head" data-reveal="up">
          <span className="label-mono">{eyebrow}</span>
          <h2 className="h-section">{title}</h2>
          <p className="lead">{lead}</p>
        </div>

        <div className="toolkit-stage" data-reveal="up" style={{ "--rd": "100ms" } as CSSProperties}>
          <span className="toolkit-bracket toolkit-bracket--tl" aria-hidden="true" />
          <span className="toolkit-bracket toolkit-bracket--tr" aria-hidden="true" />
          <span className="toolkit-bracket toolkit-bracket--bl" aria-hidden="true" />
          <span className="toolkit-bracket toolkit-bracket--br" aria-hidden="true" />
          <span className="toolkit-specimen" aria-hidden="true">
            Aa
          </span>

          <Tabs defaultValue="frontend" className="toolkit-tabs">
            <TabsList className="toolkit-tablist" aria-label="Toolkit categories">
              {stackGroups.map((group) => (
                <TabsTrigger
                  key={group.id}
                  value={group.id}
                  className="toolkit-tab"
                >
                  {group.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {stackGroups.map((group) => (
              <TabsContent
                key={group.id}
                value={group.id}
                className="toolkit-panel"
                style={{ "--accent": group.accent } as CSSProperties}
              >
                <div className="toolkit-panel-head">
                  <span className="label-mono no-rule">{group.label}</span>
                  <span className="toolkit-count">
                    {group.items.length} tools
                  </span>
                </div>
                <ul className="toolkit-grid">
                  {group.items.map((item) => {
                    const Icon = ICONS[item.icon];
                    return (
                      <li key={item.name} className="toolkit-item">
                        <span className="toolkit-icon" aria-hidden="true">
                          {Icon ? <Icon /> : null}
                        </span>
                        <div>
                          <strong>{item.name}</strong>
                          <span>{item.note}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </TabsContent>
            ))}
          </Tabs>

          <div className="toolkit-foot">
            <span>{TOOL_COUNT} tools</span>
            <span>
              Listed on this site · used across the {projects.length} projects
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
