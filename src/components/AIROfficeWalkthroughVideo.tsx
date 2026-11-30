"use client";

import { useEffect, useRef } from "react";

export default function AIROfficeWalkthroughVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const attempt = video.play();
    if (attempt) attempt.catch(() => {});
  }, []);

  return (
    <div className="rounded-2xl overflow-hidden bg-black/5 dark:bg-black/30">
      <video
        ref={videoRef}
        className="w-full h-auto rounded-2xl"
        controls
        autoPlay
        muted
        playsInline
        preload="auto"
        poster="/assets/air-office/welcome_dark.webp"
        aria-label="AIR Office walkthrough"
      >
        <source src="/assets/air-office/air-office-walkthrough.webm" type="video/webm" />
      </video>
    </div>
  );
}
