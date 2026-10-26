import { useEffect, useState } from "react";
import { Lottie } from "lottie-react";

interface PrayerAnimationProps {
  size?: number;
  loop?: boolean;
  className?: string;
}

export default function PrayerAnimation({ size = 160, loop = true, className }: PrayerAnimationProps) {
  // Paused until mounted so reduced-motion users never see a frame of motion.
  const [autoplay, setAutoplay] = useState(false);

  useEffect(() => {
    setAutoplay(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <Lottie
      src="/lottie/praying-hands.json"
      loop={loop}
      autoplay={autoplay}
      className={className}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
