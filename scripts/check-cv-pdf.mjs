#!/usr/bin/env node
// Warns (never fails the build) when the downloadable CV PDF no longer matches the CV sources.
// Fix: run the site locally, then `yarn cv:pdf` (see docs/CV.md).

import fs from "node:fs";
import { HASH_FILE, PDF_FILE, computeSourceHash } from "./cv-pdf-source.mjs";

if (!fs.existsSync(PDF_FILE)) {
  console.warn(`\nCV : le PDF ${PDF_FILE} n'existe pas encore. Lance « yarn cv:pdf » (voir docs/CV.md).`);
} else {
  const savedHash = fs.existsSync(HASH_FILE) ? fs.readFileSync(HASH_FILE, "utf8").trim() : "";
  if (savedHash !== computeSourceHash()) {
    console.warn("\nCV : le contenu ou la mise en page du CV a changé depuis la dernière génération du PDF.");
    console.warn("     Le PDF téléchargeable est peut-être périmé : lance « yarn cv:pdf » (voir docs/CV.md).");
  } else {
    console.log("CV : le PDF est à jour.");
  }
}
