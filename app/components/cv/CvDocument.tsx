import { CSSProperties } from "react";
import {
  FaCalendarAlt,
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaHome,
  FaLink,
  FaLinkedin,
  FaPhoneSquare,
  FaRegFlag,
  FaUsers,
} from "react-icons/fa";
import {
  CvEducation,
  CvExperience,
  CvInfoKind,
  CvSocial,
  FIRST_PAGE_EXPERIENCES,
  cvEducation,
  cvExperiences,
  cvInfoLines,
  cvInterests,
  cvLanguages,
  cvProfile,
  cvSkills,
  cvSocials,
} from "../../lib/data/cv";

const INFO_ICONS = {
  email: FaEnvelope,
  address: FaHome,
  age: FaCalendarAlt,
  website: FaLink,
  nationality: FaRegFlag,
  phone: FaPhoneSquare,
  status: FaUsers,
} as const;

/** Class names of the original template, used by the stylesheet. */
const INFO_CLASS: Record<CvInfoKind, string> = {
  email: "EMAIL",
  address: "ADDRESS",
  age: "BIRTH_DATE",
  website: "WEBSITE",
  nationality: "NATIONALITY",
  phone: "MOBILE_PHONE",
  status: "MARITAL_STATUS",
};

const SOCIAL_ICONS = {
  facebook: FaFacebook,
  github: FaGithub,
  linkedin: FaLinkedin,
} as const;

function BlockTitle({ children }: { children: string }) {
  return (
    <div className="cv-block-title">
      <span className="title-text">
        <span>{children}</span>
      </span>
    </div>
  );
}

function EducationEntry({ education }: { education: CvEducation }) {
  return (
    <div className="content-container">
      <div className="cv-content formation with-label contenu">
        <div className="formation-label">{education.label}</div>{" "}
        <div className="formation-place">
          <span className="formation-school">{education.school}</span> {education.city}
        </div>{" "}
        <div className="formation-date">
          <span className="formation-date-label">
            {education.datePrefix}
            <span className="start-date">{education.start}</span> à <span className="end-date">{education.end}</span>
          </span>
        </div>
        <div className="formation-content">
          <div className="formation-details">
            <ul>
              {education.details.map((detail) => (
                <li key={detail.strong}>
                  <p>
                    <strong>{detail.strong}</strong>
                    {detail.text}
                    {detail.link ? (
                      <>
                        {" "}
                        <a href={detail.link.href}>{detail.link.label}</a>
                      </>
                    ) : null}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExperienceEntry({ experience }: { experience: CvExperience }) {
  return (
    <div className="content-container">
      <div className="cv-content pro-experience with-label contenu">
        <div className="experience-label">{experience.label}</div>{" "}
        <div className="experience-place">
          <span className="experience-company">{experience.company}</span>{" "}
          <span className="experience-city">{experience.place}</span>
        </div>{" "}
        <div className="experience-date">
          <span className="experience-date-label">
            {experience.datePrefix}
            <span className="start-date">{experience.start}</span>
            {experience.end ? (
              <>
                {" à "}
                <span className="end-date">{experience.end}</span>
              </>
            ) : null}
          </span>
        </div>
        <div className="experience-content">
          <div className="experience-details">
            <ul>
              {experience.bullets.map((bullet) => (
                <li key={bullet}>
                  <p>{bullet}</p>
                </li>
              ))}
            </ul>
            <p>
              <em>
                <u>Technos</u> : {experience.technos}
              </em>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LevelBar({ level, index }: { level: number; index: number }) {
  return (
    <div className={`percent-${index + 1} percent`}>
      <div className="set-p" style={{ width: `${level}%` } as CSSProperties} />
    </div>
  );
}

function SocialEntry({ social }: { social: CvSocial }) {
  const Icon = SOCIAL_ICONS[social.network];

  return (
    <div className="content-container">
      <div className="contenu">
        <span className="nt-name socnrk-icon">
          <Icon aria-hidden="true" />
        </span>
        <span className="nt-username">
          {" "}
          <a href={social.href} target="_blank" rel="noopener noreferrer">
            {social.handle}
          </a>
        </span>
      </div>
    </div>
  );
}

/** Page 1: identity, photo and contact details on the right; profile, education and recent experience on the left. */
function PageOne() {
  const experiences = cvExperiences.slice(0, FIRST_PAGE_EXPERIENCES);

  return (
    <div className="cv-page">
      <div className="cv-template-base">
        <div className="colonneDroite">
          <div className="colonneContenu">
            <div
              className="cv-photo"
              role="img"
              aria-label="Portrait de Tsilavina Henintsoa Andriamahafaly"
              style={{
                backgroundImage: "url(/profil.jpeg)",
                backgroundPosition: "center 0px",
                backgroundRepeat: "no-repeat",
                backgroundSize: "100% auto",
                width: 129,
                height: 129,
              }}
            />
            <div className="candidat-infos">
              {cvInfoLines.map((line) => {
                const Icon = INFO_ICONS[line.kind];
                return (
                  <div key={line.kind} className={`cv-information-line ${INFO_CLASS[line.kind]}`}>
                    <span className="cv-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    {line.href ? <a href={line.href}>{line.text}</a> : line.text}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="colonneGauche">
          <div className="names">
            <div className="name">
              <h1 className="cv-username">
                <span className="firstname">{cvProfile.firstName}</span>{" "}
                <span className="lastname">{cvProfile.lastName}</span>
              </h1>
            </div>
            <div className="cv-job-sought">{cvProfile.job}</div>
            <div className="cv-bio set-bio">{cvProfile.bio}</div>
          </div>

          <div className="cv-block block-education">
            <BlockTitle>Diplômes et Formations</BlockTitle>
            <div className="block-contents">
              {cvEducation.map((education) => (
                <EducationEntry key={education.label} education={education} />
              ))}
            </div>
          </div>

          <div className="cv-block block-proxp">
            <BlockTitle>Expériences professionnelles</BlockTitle>
            <div className="block-contents">
              {experiences.map((experience) => (
                <ExperienceEntry key={experience.company} experience={experience} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Page 2: languages, social networks and interests on the right; older experience and skills on the left. */
function PageTwo() {
  const experiences = cvExperiences.slice(FIRST_PAGE_EXPERIENCES);

  return (
    <div className="cv-page">
      <div className="cv-template-base cv-template-base--pagex">
        <div className="colonneDroite p2">
          <div className="colonneContenu">
            <div className="cv-block block-skillset block-lnskill">
              <BlockTitle>Langues</BlockTitle>
              <div className="block-contents">
                {cvLanguages.map((language, index) => (
                  <div key={language.label} className="content-container">
                    <div className="cv-content asset with-label contenu">
                      <div className="cv-asset-label">{language.label}</div>
                      <LevelBar level={language.level} index={index} />
                      <div className="cv-asset-details" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cv-block block-csial">
              <BlockTitle>Réseaux sociaux</BlockTitle>
              <div className="block-contents">
                {cvSocials.map((social) => (
                  <SocialEntry key={social.network} social={social} />
                ))}
              </div>
            </div>

            <div className="cv-block block-interests">
              <BlockTitle>Centres d&apos;intérêt</BlockTitle>
              <div className="block-contents">
                {cvInterests.map((interest) => (
                  <div key={interest} className="content-container">
                    <div className="cv-info-line contenu">
                      <span className="info-line-title">{interest}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="colonneGauche p2">
          <div className="cv-block block-proxp">
            <BlockTitle>Expériences professionnelles</BlockTitle>
            <div className="block-contents">
              {experiences.map((experience) => (
                <ExperienceEntry key={experience.company} experience={experience} />
              ))}
            </div>
          </div>

          <div className="cv-block block-skillset block-clskill">
            <BlockTitle>Compétences</BlockTitle>
            <div className="block-contents">
              {cvSkills.map((skill, index) => (
                <div key={skill.label} className="content-container">
                  <div className="cv-content asset with-label contenu">
                    <div className="cv-asset-label">{skill.label}</div>
                    <LevelBar level={skill.level} index={index} />
                    <div className="cv-asset-details">
                      <p>{skill.details}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * The CV as two A4 pages, laid out like the CV hosted on cvdesignr (same columns, colors and type sizes).
 */
export default function CvDocument() {
  return (
    <div id="cv" className="cv-pages-list">
      <PageOne />
      <PageTwo />
    </div>
  );
}
