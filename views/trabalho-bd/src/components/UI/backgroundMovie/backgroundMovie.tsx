import "./backgroundMovie.scss";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface BackgroundMovieProps {
  srcBanner: string;
  srcBannerMobile: string;
}

export const BackgroundMovie = ({
  srcBanner,
  srcBannerMobile,
}: BackgroundMovieProps) => {
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      gsap.from(imgRef.current, { opacity: 0, duration: 0.6 });
      gsap.fromTo(
        imgRef.current,
        { scale: 1.06 },
        { scale: 1, duration: 3, ease: "power1.out" },
      );
    },
    { dependencies: [srcBanner] },
  );

  return (
    <picture>
      <source media="(max-width: 768px)" srcSet={srcBannerMobile} />
      <img
        key={srcBanner}
        className="bg-movie-root"
        src={srcBanner}
        alt=""
        width={1280}
        height={720}
        fetchPriority="high"
        ref={imgRef}
      />
    </picture>
  );
};
