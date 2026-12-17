import "./backgroundMovie.scss";

interface BackgroundMovieProps {
  srcBanner: string;
  srcBannerMobile: string;
}

export const BackgroundMovie = ({
  srcBanner,
  srcBannerMobile,
}: BackgroundMovieProps) => {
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
      />
    </picture>
  );
};
