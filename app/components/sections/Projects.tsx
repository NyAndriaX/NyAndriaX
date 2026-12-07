import { CSSProperties } from "react";
import { projectsData, projectsIntro } from "../../lib/data";
import SectionLayout from "../layout/SectionLayout";

/**
 * Project descriptions: context, role, deliverables and stack, laid out like README files.
 */
export default function Projects() {
  return (
    <SectionLayout id="projects" index="04" title="Projets" titleAccent="réalisés" intro={projectsIntro} sunken>
      <div className="!grid !gap-7">
        {projectsData.map((project, index) => (
          <article
            key={project.id}
            data-reveal
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
            className="reveal !border !border-line-strong !bg-panel"
          >
            <div className="!flex !flex-wrap !items-center !justify-between !gap-3 !border-b !border-line !px-6 !py-3.5 !font-mono !text-[12.5px] !text-subtle">
              <span>
                <span className="!text-accent">{String(index + 1).padStart(2, "0")}</span> projects/{project.id}
              </span>
              <span>{project.period}</span>
            </div>

            <div className="!flex !flex-wrap !gap-x-14 !gap-y-8 !px-6 !py-8">
              <div className="!min-w-0 !flex-[1_1_360px]">
                <p className="!font-mono !text-[12.5px] !text-muted">{project.category}</p>
                <h3 className="!mt-3.5 !font-display !text-4xl !leading-[1.02] !tracking-tight sm:!text-[46px]">
                  {project.name}
                </h3>
                <p className="!mt-3.5 !text-sm !font-medium">{project.role}</p>
                <p className="!mt-4 !text-base !leading-[1.7] !text-muted">{project.context}</p>
              </div>

              <div className="!min-w-0 !flex-[1_1_360px]">
                <p className="!mb-3.5 !font-mono !text-[12.5px] !text-subtle">{"// livré"}</p>
                <ul className="!grid !gap-3 !text-[15px] !leading-[1.65] !text-muted">
                  {project.achievements.map((achievement) => (
                    <li key={achievement} className="!flex !gap-3.5">
                      <span aria-hidden="true" className="!shrink-0 !font-mono !text-accent">
                        →
                      </span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="!flex !flex-wrap !items-center !justify-between !gap-4 !border-t !border-line !px-6 !py-4">
              <ul className="!flex !flex-wrap !gap-2">
                {project.stack.map((technology) => (
                  <li key={technology} className="tag">
                    {technology}
                  </li>
                ))}
              </ul>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!font-mono !text-[13.5px] !text-accent hover:!underline"
                >
                  Voir le site ↗
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </SectionLayout>
  );
}
