import { CSSProperties } from "react";
import { FiMapPin } from "react-icons/fi";
import { contactLocation, contactMapsUrl } from "../../lib/data";
import SectionLayout from "../layout/SectionLayout";

const STATS = [
  { value: "4+", label: "Années d'expérience", highlight: false },
  { value: "10", label: "Technologies maîtrisées", highlight: false },
  { value: "20+", label: "Projets réalisés", highlight: true },
];

/**
 * About section: short personal statement and key figures.
 */
export default function About() {
  return (
    <SectionLayout id="about" index="01" title="À propos" titleAccent="de moi">
      <div className="!flex !flex-wrap !items-start !gap-x-16 !gap-y-12 lg:!gap-x-[72px]">
        <div data-reveal className="reveal !min-w-0 !flex-[1.2_1_420px]">
          <p className="!font-display !text-[28px] !leading-[1.3] !tracking-tight sm:!text-[34px]">
            Une personne passionnée par l&apos;informatique, dynamique dans ce domaine, qui n&apos;hésite pas à
            s&apos;engager car plus on avance ensemble, on gagne ensemble.
          </p>
          <p className="!mt-7 !max-w-[560px] !text-[17.5px] !leading-[1.75] !text-muted">
            Mon parcours témoigne de ma capacité à m&apos;adapter avec agilité à chaque défi, garantissant ainsi des
            performances remarquables dans le domaine du développement logiciel.
          </p>

          <a
            href={contactMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="!mt-8 !inline-flex !items-center !gap-2.5 !font-mono !text-[13.5px] !text-muted hover:!text-foreground"
          >
            <FiMapPin className="!shrink-0 !text-accent" aria-hidden="true" />
            {contactLocation}
          </a>
        </div>

        <dl className="!min-w-0 !flex-[0.8_1_300px] !border-t !border-line-strong">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
              className="reveal !flex !items-baseline !justify-between !gap-4 !border-b !border-line !py-5"
            >
              <dd className={`!font-display !text-[64px] !leading-none sm:!text-[76px] ${stat.highlight ? "!text-accent" : ""}`}>
                {stat.value}
              </dd>
              <dt className="!text-right !font-mono !text-[13px] !text-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </SectionLayout>
  );
}
