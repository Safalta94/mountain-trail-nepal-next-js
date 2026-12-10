import Image from "next/image";

interface FooterBackgroundProps {
  video?: string;
  image: string;
}

export default function FooterBackground({ video, image }: FooterBackgroundProps) {
  return (
    <div className="footer__media" aria-hidden="true">
      {video ? (
        <video
          src={video}
          poster={image}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <Image src={image} alt="Himalayan mountain landscape" fill sizes="100vw" />
      )}
      <div className="footer__overlay" />
    </div>
  );
}