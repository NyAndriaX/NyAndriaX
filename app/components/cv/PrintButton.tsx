"use client";

import { FiPrinter } from "react-icons/fi";

/**
 * Opens the browser print dialog. Useful on a computer; hidden on phones, where the PDF
 * download button is the way to get the CV.
 */
export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn !h-10 !px-5 !text-sm max-sm:!hidden">
      <FiPrinter aria-hidden="true" />
      Imprimer
    </button>
  );
}
