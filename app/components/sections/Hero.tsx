import Image from "next/image";
import { ReactNode } from "react";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { cvUrl, heroData, socialLinksData } from "../../lib/data";

function Str({ children }: { children: ReactNode }) {
  return (
    <span className="!text-accent">
      {'"'}
      {children}
      {'"'}
    </span>
  );
}

/**
 * Landing hero: name, role, pitch, calls to action, portrait and a small code card.
 * Rendered on the server so the content is available to crawlers immediately.
 */
export default function Hero() {
  const githubLink = socialLinksData.find((link) => link.kind === "github")?.href ?? "#";

  return (
    <section id="home" aria-label="Présentation">
      <div className="!mx-auto !flex !w-full !max-w-[1200px] !flex-wrap !items-center !gap-x-16 !gap-y-20 !px-5 !pb-20 !pt-32 sm:!px-8 lg:!px-12 lg:!pb-24 lg:!pt-36">
        <div className="!min-w-0 !flex-[1.2_1_480px]">
          <p className="!flex !items-center !gap-3 !font-mono !text-[13px] !text-muted">
            <span className="live-dot" aria-hidden="true" />
            {heroData.availability}
          </p>

          <h1 className="!mt-8 !font-display !text-[64px] !leading-[0.98] !tracking-tight sm:!text-[84px] lg:!text-[96px]">
            <span className="!block">{heroData.firstName}</span>{" "}
            <span className="!block">{heroData.middleName}</span>{" "}
            <em className="!block !text-accent">{heroData.lastName}</em>
          </h1>

          <p className="!mt-8 !font-mono !text-base !text-foreground sm:!text-lg">
            {heroData.title}
            <span className="caret" aria-hidden="true" />
          </p>

          <p className="!mt-6 !max-w-[540px] !text-lg !leading-[1.7] !text-muted">{heroData.summary}</p>

          <div className="!mt-10 !flex !flex-wrap !items-center !gap-3.5">
            <a href="#contact" className="btn btn-primary">
              Me contacter
              <FiArrowRight aria-hidden="true" />
            </a>
            <a href={cvUrl} target="_blank" rel="noopener noreferrer" className="btn">
              <FiDownload aria-hidden="true" />
              Télécharger CV
            </a>
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="!inline-flex !h-12 !items-center !px-2 !font-mono !text-sm !text-foreground hover:!text-accent"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="!flex !flex-[0.8_1_300px] !justify-center">
          <div className="!relative !w-full !max-w-[340px] !pb-28 sm:!pb-32">
            <div className="frame !border !border-line !bg-panel !p-2.5">
              <div className="!relative !aspect-[4/5] !overflow-hidden !bg-panel">
                <Image
                  src="/profil.jpeg"
                  alt="Portrait de Tsilavina Henintsoa Andriamahafaly, développeur full stack"
                  fill
                  priority
                  sizes="(max-width: 640px) 320px, 340px"
                  className="!object-cover"
                />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="!absolute !-right-3 !bottom-0 !left-0 !border !border-line-strong !bg-[color:var(--overlay-bg)] !shadow-[0_24px_60px_-20px_var(--shadow-color)] sm:!-left-16 sm:!-right-8"
            >
              <div className="!flex !items-center !gap-2 !border-b !border-line !px-3.5 !py-2.5 !font-mono !text-xs !text-subtle">
                <span className="!h-2 !w-2 !rounded-full !bg-line-strong" />
                <span className="!h-2 !w-2 !rounded-full !bg-line-strong" />
                <span className="!h-2 !w-2 !rounded-full !bg-line-strong" />
                <span className="!ml-2">tsilavina.ts</span>
              </div>
              <div className="!px-4 !py-3.5 !font-mono !text-[12.5px] !leading-[1.75] !text-muted">
                <p>
                  <span className="!text-accent">const</span> <span className="!text-foreground">tsilavina</span> = {"{"}
                </p>
                <p className="!pl-4">
                  role: <Str>Full Stack</Str>,
                </p>
                <p className="!pl-4">
                  location: <Str>Antananarivo</Str>,
                </p>
                <p className="!pl-4">
                  experience: <Str>4+ ans</Str>,
                </p>
                <p className="!pl-4">
                  stack: [<Str>React</Str>, <Str>Flutter</Str>],
                </p>
                <p className="!pl-4">
                  available: <span className="!text-foreground">true</span>,
                </p>
                <p>{"};"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="!border-y !border-line !bg-sunken">
        <ul
          aria-label="Technologies principales"
          className="!mx-auto !flex !w-full !max-w-[1200px] !flex-wrap !gap-x-7 !gap-y-2.5 !px-5 !py-5 !font-mono !text-[13px] !uppercase !tracking-[0.06em] !text-subtle sm:!px-8 lg:!px-12"
        >
          {heroData.stackStrip.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
