// Shared by generate-cv-pdf.mjs and check-cv-pdf.mjs: where the PDF lives and how to tell
// whether it is out of date compared with the CV sources.

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const PDF_FILE = path.join("public", "CV-Tsilavina-Andriamahafaly.pdf");
export const HASH_FILE = path.join("scripts", "cv-pdf.hash");

// Anything that changes the printed CV: its content, its markup and its styles.
const SOURCES = ["app/lib/data/cv.ts", "app/components/cv/CvDocument.tsx", "app/cv/cv.css"];

export function computeSourceHash() {
  const hash = crypto.createHash("sha256");
  SOURCES.forEach((file) => hash.update(fs.readFileSync(file)));
  return hash.digest("hex");
}
