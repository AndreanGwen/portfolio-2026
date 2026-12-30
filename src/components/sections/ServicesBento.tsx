import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Code2, Cpu, FolderKanban, Layers } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { projects } from "@/lib/portfolio-data";

const cmsTasks = ["CMS Website", "CRUD Website", "API Website", "Authentication"];

export function ServicesBento() {
  const projectCount = projects.length;

  return (
    <section id="services" className="section services">
      <span className="services-glow" aria-hidden="true" />
      <div className="container-x">
        <div className="section-head">
          <div className="section-head-copy" data-reveal="up">
            <span className="label-mono">02 — What I do</span>
            <h2 className="h-section">
              Four ways to
              <br />
              <em className="serif-it tone-blue">ship an idea.</em>
            </h2>
          </div>
          <div className="section-head-side" data-reveal="up" style={{ "--rd": "90ms" } as CSSProperties}>
            <p className="lead">
              From a responsive website to a connected device, I combine modern
              development practices with thoughtful interface design to turn
              ideas into working products.
            </p>
            <span className="section-hint">Interactive · move your pointer</span>
          </div>
        </div>

        <div className="bento">
          <div className="bento-cell bento-cell--7" data-reveal="up">
            <SpotlightCard color="#7f99ff" intensity={0.15} className="bento-tile">
              <div className="bento-head">
                <span className="bento-icon" style={{ "--tone": "#7f99ff" } as CSSProperties}>
                  <Code2 size={18} />
                </span>
                <span className="bento-index">01</span>
              </div>
              <div className="bento-copy">
                <span className="bento-tag tone-blue">Web Development</span>
                <h3>
                  Websites that
                  <br />
                  <em className="serif-it tone-blue">stay fast.</em>
                </h3>
                <p>
                  Fast, responsive, and scalable websites built with modern web
                  technologies — from marketing sites to full-stack apps.
                </p>
              </div>

              <div className="bento-window" aria-hidden="true">
                <div className="bento-window-bar">
                  <span className="bento-window-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <em>stack.ts</em>
                </div>
                <div className="bento-code">
                  <p>
                    <span className="c-key">const</span> stack = [
                    <span className="c-str">&quot;Next.js&quot;</span>,{" "}
                    <span className="c-str">&quot;TypeScript&quot;</span>,{" "}
                    <span className="c-str">&quot;Node.js&quot;</span>];
                  </p>
                  <p>
                    <span className="c-key">export default</span> ship(stack);{" "}
                    <span className="c-com">
                      {"//"} {projectCount} projects in this portfolio
                    </span>
                  </p>
                </div>
              </div>

              <div className="bento-foot">
                <span className="bento-meta">MERN · Next.js · TypeScript</span>
                <Link className="bento-link" href="/project">
                  See projects <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>
          </div>

          <div className="bento-cell bento-cell--5" data-reveal="up">
            <SpotlightCard color="#b9a4ff" intensity={0.15} className="bento-tile">
              <div className="bento-head">
                <span className="bento-icon" style={{ "--tone": "#b9a4ff" } as CSSProperties}>
                  <Layers size={18} />
                </span>
                <span className="bento-index">02</span>
              </div>
              <div className="bento-copy">
                <span className="bento-tag tone-violet">UI/UX Design</span>
                <h3>
                  Interfaces with
                  <br />
                  <em className="serif-it tone-violet">intent.</em>
                </h3>
                <p>
                  Visually appealing, user-friendly interfaces for websites and
                  applications — wireframed and refined in Figma.
                </p>
              </div>

              <div className="bento-wire" aria-hidden="true">
                <div className="bento-wire-top">
                  <span className="bento-wire-dot" />
                  <span className="bento-wire-bar" />
                  <span className="bento-wire-pill" />
                </div>
                <div className="bento-wire-grid">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className="bento-swatches">
                  <i style={{ background: "#b9a4ff" }} />
                  <i style={{ background: "#7f99ff" }} />
                  <i style={{ background: "#69e8c7" }} />
                  <i style={{ background: "#ff987c" }} />
                  <span>design tokens</span>
                </div>
              </div>

              <div className="bento-foot">
                <span className="bento-meta">Figma · wireframes · tokens</span>
              </div>
            </SpotlightCard>
          </div>

          <div className="bento-cell bento-cell--5" data-reveal="up">
            <SpotlightCard color="#ff987c" intensity={0.15} className="bento-tile">
              <div className="bento-head">
                <span className="bento-icon" style={{ "--tone": "#ff987c" } as CSSProperties}>
                  <Cpu size={18} />
                </span>
                <span className="bento-index">03</span>
              </div>
              <div className="bento-copy">
                <span className="bento-tag tone-coral">IoT Development</span>
                <h3>
                  Hardware that
                  <br />
                  <em className="serif-it tone-coral">talks back.</em>
                </h3>
                <p>
                  Prototypes and applications for connected devices — bridging
                  web interfaces with embedded hardware.
                </p>
              </div>

              <div className="bento-device" aria-hidden="true">
                <div className="bento-device-head">
                  <span className="live-dot" />
                  <strong>ESP32 · Smart Car</strong>
                  <span className="bento-device-chip">REST API</span>
                </div>
                <div className="bento-device-body">
                  <div className="bento-pad">
                    <i />
                    <i />
                    <i />
                    <i />
                    <b />
                  </div>
                  <ul>
                    <li>Real-time car control</li>
                    <li>ESP32 integration</li>
                    <li>Responsive dashboard</li>
                  </ul>
                </div>
              </div>

              <div className="bento-foot">
                <span className="bento-meta">ESP32 · REST API · Arduino</span>
                <a
                  className="bento-link"
                  href="https://github.com/AndreanGwen/IOT_Development.git"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Smart Car project <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          </div>

          <div className="bento-cell bento-cell--7" data-reveal="up">
            <SpotlightCard color="#69e8c7" intensity={0.15} className="bento-tile">
              <div className="bento-head">
                <span className="bento-icon" style={{ "--tone": "#69e8c7" } as CSSProperties}>
                  <FolderKanban size={18} />
                </span>
                <span className="bento-index">04</span>
              </div>
              <div className="bento-copy">
                <span className="bento-tag tone-mint">CMS Development</span>
                <h3>
                  Content that
                  <br />
                  <em className="serif-it tone-mint">stays editable.</em>
                </h3>
                <p>
                  Content management systems for websites and applications —
                  modelled, built, and maintained end to end.
                </p>
              </div>

              <div className="bento-cms" aria-hidden="true">
                <div className="bento-cms-head">
                  <span>4Clover · content model</span>
                  <em>4clover.id</em>
                </div>
                <ul>
                  {cmsTasks.map((task) => (
                    <li key={task}>
                      <span className="bento-check">
                        <Check size={12} />
                      </span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bento-foot">
                <span className="bento-meta">4Clover · CMS · CRUD · Auth</span>
                <a
                  className="bento-link"
                  href="https://www.4clover.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit 4clover.id <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
