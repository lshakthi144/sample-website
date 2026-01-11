"use client";

import Image from "next/image";
import { useState } from "react";

type SoundType = "bark" | "growl" | "whine";

interface LuckyPhotoProps {
  size?: "small" | "medium" | "large";
  alt?: string;
  className?: string;
  sound?: SoundType;
}

const soundFiles: Record<SoundType, string> = {
  bark: "/bark.mp3",
  growl: "/growl.mp3",
  whine: "/whine.mp3",
};

const soundLabels: Record<SoundType, string> = {
  bark: "bark",
  growl: "growl",
  whine: "whine",
};

const ringColors: Record<SoundType, string> = {
  bark: "ring-pink-300",
  growl: "ring-red-300",
  whine: "ring-blue-300",
};

export default function LuckyPhoto({
  size = "medium",
  alt = "Lucky the Shih Tzu",
  className = "",
  sound = "bark",
}: LuckyPhotoProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const sizeClasses = {
    small: "w-24 h-24",
    medium: "w-48 h-48",
    large: "w-64 h-64",
  };

  const playSound = () => {
    setIsPlaying(true);

    const audio = new Audio(soundFiles[sound]);
    audio.volume = 1.0;
    audio.play().catch((err) => {
      console.error("Audio play failed:", err);
    });

    setTimeout(() => setIsPlaying(false), 500);
  };

  return (
    <button
      onClick={playSound}
      type="button"
      className={`relative ${sizeClasses[size]} rounded-full overflow-hidden border-4 border-white shadow-xl cursor-pointer hover:scale-105 transition-transform active:scale-95 ${className} ${isPlaying ? `animate-pulse ring-4 ${ringColors[sound]}` : ""}`}
      aria-label={`Click to hear Lucky ${soundLabels[sound]}!`}
      title={`Click me to hear Lucky ${soundLabels[sound]}!`}
    >
      <Image
        src="/images/lucky.jpg"
        alt={alt}
        fill
        className="object-cover"
        priority
        unoptimized
      />
    </button>
  );
}
