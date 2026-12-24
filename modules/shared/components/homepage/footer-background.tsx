interface FooterBackgroundProps {
  video?: string | false;
  image?: string | false;
}

export default function FooterBackground({ video, image }: FooterBackgroundProps) {
  return (
    <div className="footer__media" aria-hidden="true">
      {(video || image) && (
        <video
          src={video || undefined}
          poster={image || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
      <div className="footer__overlay" />
    </div>
  );
}
