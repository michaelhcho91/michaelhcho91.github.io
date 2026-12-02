import { getLogoPath } from "./utils";

const Logo = ({
  logo,
  alt,
  link,
}: {
  logo: string;
  alt: string;
  link: string;
}) => {
  const src = getLogoPath(logo);

  return (
    <img
      className="logo"
      loading="lazy"
      src={src}
      alt={alt}
      onClick={() => {
        window.open(link, "_blank", "noopener,noreferrer");
      }}
    />
  );
};

export default Logo;
