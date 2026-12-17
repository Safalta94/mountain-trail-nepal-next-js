interface FooterBackgroundProps {
  video: string;
  image: string;
}

export default function FooterBackground({ video, image }: FooterBackgroundProps) {
  return (
    <div className="footer__media" aria-hidden="true">
      <video
        src={video}
        poster={image}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="footer__overlay" />
    </div>
  );
}
