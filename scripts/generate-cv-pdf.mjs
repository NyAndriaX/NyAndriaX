#!/usr/bin/env node
// Generates public/CV-Tsilavina-Andriamahafaly.pdf from the /cv page with headless Chrome.
//
//   1. start the site:        yarn dev        (or: yarn build && yarn start)
//   2. in another terminal:   yarn cv:pdf
//   3. commit the new PDF and scripts/cv-pdf.hash
//
// Options (environment variables):
//   CV_SITE_URL   address of the running site (default http://localhost:3000)
//   CHROME_PATH   path of the Chrome/Chromium executable, if it is not found automatically

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { HASH_FILE, PDF_FILE, computeSourceHash } from "./cv-pdf-source.mjs";

const SITE_URL = (process.env.CV_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const EXPECTED_PAGES = 2;

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

function fail(message) {
  console.error(`\n${message}`);
  process.exit(1);
}

const chrome = CHROME_CANDIDATES.find((candidate) => fs.existsSync(candidate));
if (!chrome) fail("Chrome est introuvable. Installe Google Chrome ou indique son chemin avec CHROME_PATH=...");

try {
  const response = await fetch(`${SITE_URL}/cv`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
} catch (error) {
  fail(`Le site ne répond pas sur ${SITE_URL}/cv (${error.message}).\nLance d'abord « yarn dev » dans un autre terminal.`);
}

const output = path.resolve(PDF_FILE);
fs.mkdirSync(path.dirname(output), { recursive: true });

execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=10000",
    `--print-to-pdf=${output}`,
    `${SITE_URL}/cv`,
  ],
  { stdio: "ignore" },
);

// Each page is a "/Type /Page" object (not "/Pages"): the CV must be exactly two A4 sheets.
const pageCount = (fs.readFileSync(output).toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
if (pageCount !== EXPECTED_PAGES) {
  fail(`Le PDF contient ${pageCount} page(s) au lieu de ${EXPECTED_PAGES} : le texte déborde. Raccourcis le contenu de app/lib/data/cv.ts.`);
}

fs.writeFileSync(HASH_FILE, `${computeSourceHash()}\n`);
console.log(`PDF généré : ${PDF_FILE} (${pageCount} pages, ${(fs.statSync(output).size / 1024).toFixed(0)} Ko).`);
console.log("Pense à commiter le PDF et scripts/cv-pdf.hash.");
