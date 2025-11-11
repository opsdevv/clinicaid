import { useEffect, useState } from "react";
import Lottie from "lottie-react";

interface LottieIconProps {
  url: string;
  loop?: boolean;
  className?: string;
}

export const LottieIcon = ({ url, loop = true, className = "h-full w-full" }: LottieIconProps) => {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => setAnimationData(data))
      .catch(() => setAnimationData(null));
  }, [url]);

  if (!animationData) return null;

  return <Lottie animationData={animationData} loop={loop} className={className} />;
};
