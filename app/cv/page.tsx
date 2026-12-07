import type { Metadata } from "next";
import { Lato, Lobster } from "next/font/google";
import Link from "next/link";
import { FiArrowLeft, FiDownload } from "react-icons/fi";
import CvDocument from "../components/cv/CvDocument";
import PrintButton from "../components/cv/PrintButton";
import { cvPdfUrl } from "../lib/data";
import "./cv.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const lobster = Lobster({
  variable: "--font-lobster",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const CV_TITLE = "CV de Tsilavina Henintsoa Andriamahafaly, développeur full-stack";
const CV_DESCRIPTION =
  "CV de Tsilavina Henintsoa Andriamahafaly, ingénieur en génie logiciel et développeur full-stack : expériences chez Gando et Tutodocteur, formation, compétences.";

export const metadata: Metadata = {
  title: { absolute: CV_TITLE },
  description: CV_DESCRIPTION,
  alternates: { canonical: "/cv" },
  openGraph: { type: "profile", url: "/cv", title: CV_TITLE, description: CV_DESCRIPTION },
};

export default function CvPage() {
  return (
    <div className={`cv-viewport ${lato.variable} ${lobster.variable}`}>
      <div className="cv-toolbar">
        <div className="!mx-auto !flex !h-16 !w-full !max-w-[1200px] !items-center !justify-between !gap-4 !px-5 sm:!px-8 lg:!px-12">
          <Link
            href="/"
            className="!flex !items-center !gap-2 !font-mono !text-[13px] !text-muted hover:!text-accent"
          >
            <FiArrowLeft aria-hidden="true" />
            <span>
              <span className="max-sm:!hidden">Retour au </span>portfolio
            </span>
          </Link>
          <div className="!flex !items-center !gap-3">
            <PrintButton />
            <a
              href={cvPdfUrl}
              download="CV-Tsilavina-Andriamahafaly.pdf"
              className="btn btn-primary !h-10 !px-5 !text-sm"
            >
              <FiDownload aria-hidden="true" />
              Télécharger le PDF
            </a>
          </div>
        </div>
      </div>

      <main className="cv-scroll">
        <CvDocument />
      </main>
    </div>
  );
}
