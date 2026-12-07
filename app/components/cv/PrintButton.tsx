"use client";

import { FiDownload } from "react-icons/fi";

/**
 * Opens the browser print dialog: choosing "Save as PDF" there downloads the CV.
 */
export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-primary !h-10 !px-5 !text-sm">
      <FiDownload aria-hidden="true" />
      Télécharger en PDF
    </button>
  );
}
