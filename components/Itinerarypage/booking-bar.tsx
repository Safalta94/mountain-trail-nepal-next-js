"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

interface BookingBarProps {
  price: number;
  reserveHref: string;
  inquireHref: string;
}

export function BookingBar({ price, reserveHref, inquireHref }: BookingBarProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Hide while the card's own buttons or the footer are on screen
    const targets = document.querySelectorAll(
      ".booking__actions, .footer__section",
    );
    const visible = new Set<Element>();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      setShow(visible.size === 0);
    });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="booking-bar" data-show={show} inert={!show}>
      <p className="booking-bar__price">
        <span className="booking-bar__amount">
          {price ? `USD ${formatPrice(price)}` : "Price on request"}
        </span>
        {price > 0 && <span className="booking-bar__unit">per person</span>}
      </p>

      <div className="booking-bar__actions">
        <Button
          href={inquireHref}
          variant="secondary"
          className="booking-bar__btn"
        >
          Inquire
        </Button>
        <Button
          href={reserveHref}
          variant="primary"
          className="booking-bar__btn"
        >
          Reserve
        </Button>
      </div>
    </div>
  );
}
