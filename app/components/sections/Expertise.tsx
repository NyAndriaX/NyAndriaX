import { CSSProperties } from "react";
import { skillGroupsData } from "../../lib/data";
import SectionLayout from "../layout/SectionLayout";

/**
 * Technical skills as a directory-style table: one row per category.
 */
export default function Expertise() {
  return (
    <SectionLayout id="expertise" index="02" title="Compétences" titleAccent="techniques" sunken>
      <ul className="!border-t !border-line-strong">
        {skillGroupsData.map((group, index) => (
          <li
            key={group.id}
            data-reveal
            style={{ "--reveal-delay": `${Math.min(index * 50, 250)}ms` } as CSSProperties}
            className="reveal !flex !flex-wrap !gap-x-12 !gap-y-5 !border-b !border-line !py-6"
          >
            <div className="!flex-[0_0_280px] !max-w-full">
              <p className="!font-mono !text-[13px] !text-accent">{group.id}/</p>
              <h3 className="!mt-2 !text-[19px] !font-semibold !tracking-tight">{group.title}</h3>
            </div>
            <ul className="!flex !min-w-0 !flex-[1_1_400px] !flex-wrap !content-start !gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="tag">
                  {skill}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </SectionLayout>
  );
}
