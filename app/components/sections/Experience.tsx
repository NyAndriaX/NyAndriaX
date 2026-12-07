import { CSSProperties } from "react";
import { experienceData } from "../../lib/data";
import SectionLayout from "../layout/SectionLayout";

/** Number of highlights shown before the native "see more" disclosure. */
const VISIBLE_HIGHLIGHTS = 4;

/**
 * Professional experience presented like a git log: one entry per role, most recent first.
 */
export default function Experience() {
  return (
    <SectionLayout id="experience" index="03" title="Expériences" titleAccent="professionnelles">
      <p className="!-mt-6 !mb-12 !font-mono !text-[13px] !text-subtle">$ git log --career --oneline</p>

      <ol className="!border-t !border-line-strong">
        {experienceData.map((experience) => {
          const visibleHighlights = experience.highlights.slice(0, VISIBLE_HIGHLIGHTS);
          const hiddenHighlights = experience.highlights.slice(VISIBLE_HIGHLIGHTS);

          return (
            <li
              key={experience.id}
              data-reveal
              style={{ "--reveal-delay": "0ms" } as CSSProperties}
              className="reveal !flex !flex-wrap !gap-x-14 !gap-y-6 !border-b !border-line !py-9"
            >
              <div className="!flex-[0_0_280px] !max-w-full">
                <p className="!flex !items-center !gap-2.5 !font-mono !text-[13px] !text-muted">
                  <span
                    aria-hidden="true"
                    className={`!h-2.5 !w-2.5 !rounded-full !border-2 ${
                      experience.isCurrent ? "!border-accent !bg-accent" : "!border-line-strong !bg-background"
                    }`}
                  />
                  {experience.period}
                </p>
                {experience.statusLabel ? (
                  <p
                    className={`!mt-3 !inline-block !rounded !border !px-2.5 !py-0.5 !font-mono !text-xs ${
                      experience.isCurrent ? "!border-accent !text-accent" : "!border-line-strong !text-muted"
                    }`}
                  >
                    {experience.statusLabel}
                  </p>
                ) : null}
                <h3 className="!mt-4 !font-display !text-4xl !leading-[1.05] !tracking-tight">{experience.company}</h3>
                <p className="!mt-2 !text-[15.5px] !font-medium">{experience.role}</p>
                {experience.mode ? (
                  <p className="!mt-1 !font-mono !text-[12.5px] !text-subtle">{experience.mode}</p>
                ) : null}
                {experience.note ? (
                  <p className="!mt-3 !text-sm !leading-relaxed !text-muted">{experience.note}</p>
                ) : null}
              </div>

              <div className="!min-w-0 !flex-[1_1_440px]">
                <ul className="!grid !gap-3 !text-[15.5px] !leading-[1.65] !text-muted">
                  {visibleHighlights.map((highlight) => (
                    <li key={highlight} className="!flex !gap-3.5">
                      <span aria-hidden="true" className="!shrink-0 !font-mono !text-accent">
                        +
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {hiddenHighlights.length > 0 ? (
                  <details className="more !mt-4">
                    <summary className="!font-mono !text-[13px] !text-accent">
                      <span className="more-closed">▸ voir le détail ({hiddenHighlights.length} lignes de plus)</span>
                      <span className="more-open">▾ masquer le détail</span>
                    </summary>
                    <ul className="!mt-4 !grid !gap-3 !text-[15.5px] !leading-[1.65] !text-muted">
                      {hiddenHighlights.map((highlight) => (
                        <li key={highlight} className="!flex !gap-3.5">
                          <span aria-hidden="true" className="!shrink-0 !font-mono !text-accent">
                            +
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : null}

                <ul className="!mt-6 !flex !flex-wrap !gap-2">
                  {experience.skills.map((skill) => (
                    <li key={skill} className="tag tag-quiet">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </SectionLayout>
  );
}
