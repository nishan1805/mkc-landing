"use client";

import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function allowsMotion() {
  return window.matchMedia(motionQuery).matches;
}

function serverAllowsMotion() {
  return false;
}

export default function HeroVideo() {
  const playVideo = useSyncExternalStore(subscribe, allowsMotion, serverAllowsMotion);

  if (!playVideo) return null;

  return (
    <video poster="/assets/hero-poster.webp" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
      <source src="/assets/hero.webm" type="video/webm" />
      <source src="/assets/hero.mp4" type="video/mp4" />
    </video>
  );
}
