"use client";

import { useSyncExternalStore } from "react";

const TIME_ZONE = "Indian/Antananarivo";
const REFRESH_INTERVAL_MS = 30_000;

function getClientSnapshot(): string {
  return new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }).format(new Date());
}

// The server has no meaningful "now" for the visitor: render without the time, then fill it in on the client.
function getServerSnapshot(): string {
  return "";
}

function subscribe(onChange: () => void): () => void {
  const intervalId = window.setInterval(onChange, REFRESH_INTERVAL_MS);
  return () => window.clearInterval(intervalId);
}

/**
 * Current time in Antananarivo, kept in sync with the browser clock.
 */
export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  return <span>Antananarivo, MG · UTC+3{time ? ` · ${time}` : ""}</span>;
}
