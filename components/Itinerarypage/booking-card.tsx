"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { BookingBar } from "./booking-bar";
import type { ItineraryBooking } from "@/lib/api/itinerary";

const FALLBACK_BOOKING: ItineraryBooking = {
  priceLabel: "Starting from",
  price: 290,
  priceUnit: "USD / Person",
  travelersLabel: "Number of Travelers",
  travelerOptions: [
    { value: 1, label: "1 pax - USD 290", total: 290 },
    { value: 2, label: "2 pax - USD 580", total: 580 },
    { value: 3, label: "3 pax - USD 870", total: 870 },
    { value: 4, label: "4 pax - USD 1,160", total: 1160 },
  ],
  totalLabel: "Estimated Trip Total",
  totalNote: "Inclusive of ACAP permits & taxes",
  currency: "USD",
  reserve: { label: "Reserve Retreat Space", href: "/contact" },
  inquire: { label: "Inquire Trail Guide", href: "/contact" },
  whyTitle: "Why Travel With Us?",
  whyItems: [
    { label: "Expert local guides", icon: "/images/booking/guides.svg" },
    { label: "Safe and secure journeys", icon: "/images/booking/safe.svg" },
    { label: "Trips made for you", icon: "/images/booking/tailored.svg" },
    {
      label: "Support throughout your journey",
      icon: "/images/booking/support.svg",
    },
  ],
  custom: {
    title: "Need custom dates?",
    phone: "+977 1 4700000",
    phoneHref: "tel:+97714700000",
    guide: {
      name: "Acharya Pasang Gurung",
      role: "Lead Mindfulness & Sound Master",
      avatar: "/images/booking/guide.jpg",
    },
  },
};

interface BookingCustomProps {
  custom: ItineraryBooking["custom"];
  className?: string;
}

function BookingCustom({ custom, className = "" }: BookingCustomProps) {
  return (
    <Reveal className={`booking__custom ${className}`}>
      <div className="booking__custom-text">
        <h3>{custom.title}</h3>
        <a href={custom.phoneHref}>{custom.phone}</a>
      </div>

      <div className="booking__guide">
        <div className="booking__guide-avatar">
          <Image
            src={custom.guide.avatar}
            alt={custom.guide.name}
            fill
            sizes="44px"
          />
        </div>
        <div className="booking__guide-text">
          <p>{custom.guide.name}</p>
          <p>{custom.guide.role}</p>
        </div>
      </div>
    </Reveal>
  );
}

interface BookingCardProps {
  data?: ItineraryBooking;
}

export function BookingCard({ data = FALLBACK_BOOKING }: BookingCardProps) {
  const [selected, setSelected] = useState(data.travelerOptions[0]?.value ?? 1);

  const hasDiscount =
    data.discountPrice != null && data.discountPrice < data.price;
  const price = hasDiscount ? data.discountPrice! : data.price;

  const option = data.travelerOptions.find((o) => o.value === selected);
  const total = option?.total ?? price * selected;

  return (
    <>
      <aside id="booking" className="booking__wrap">
        <Reveal className="booking__card">
          <div className="booking__main">
            <div className="booking__price">
              <p className="booking__eyebrow">{data.priceLabel}</p>
              <p className="booking__amount">
                <span className="booking__amount-value">${price}</span>
                {hasDiscount ? (
                  <span className="booking__amount-unit">
                    <del className="booking__eyebrow booking__amount-original">
                      <span className="sr-only">Original price </span>$
                      {data.price}
                    </del>
                    <span className="booking__eyebrow">{data.priceUnit}</span>
                  </span>
                ) : (
                  <span className="booking__eyebrow">{data.priceUnit}</span>
                )}
              </p>
            </div>

            <div className="booking__contents">
              <div className="booking__field">
                <label htmlFor="booking-travelers" className="booking__label">
                  {data.travelersLabel}
                </label>
                <div className="booking__select">
                  <select
                    id="booking-travelers"
                    value={selected}
                    onChange={(e) => setSelected(Number(e.target.value))}
                  >
                    {data.travelerOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden="true"
                    width="12"
                    height="8"
                    viewBox="0 0 12 8"
                    fill="currentColor"
                  >
                    <path d="M0 0h12L6 8z" />
                  </svg>
                </div>
              </div>

              <div className="booking__total" aria-live="polite">
                <div className="booking__total-text">
                  <p className="booking__eyebrow">{data.totalLabel}</p>
                  <p className="booking__note">{data.totalNote}</p>
                </div>
                <div className="booking__total-price">
                  <p className="booking__total-value">
                    {data.currency} {total.toLocaleString("en-US")}
                  </p>
                </div>
              </div>
            </div>

            <div className="booking__actions">
              <Button
                href={data.reserve.href}
                variant="primary"
                className="w-full"
                hideIcon
              >
                <Image
                  src="/images/booking/reserve.svg"
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                />
                {data.reserve.label}
              </Button>

              <Button
                href={data.inquire.href}
                variant="secondary"
                className="w-full"
                hideIcon
              >
                <Image
                  src="/images/booking/inquire.svg"
                  alt=""
                  aria-hidden="true"
                  width={17}
                  height={20}
                />
                {data.inquire.label}
              </Button>
            </div>
          </div>

          <hr className="booking__divider" />

          <div className="booking__why">
            <h3>{data.whyTitle}</h3>
            <ul>
              {data.whyItems.map((item) => (
                <li key={item.label}>
                  <Image
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    width={18}
                    height={18}
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Desktop: in the sidebar, under the booking card */}
        <BookingCustom custom={data.custom} className="max-lg:hidden!" />
      </aside>

      {/* Mobile and tablet: last in the section, after the FAQ */}
      <BookingCustom custom={data.custom} className="lg:hidden!" />

      <BookingBar
        price={price}
        currency={data.currency}
        reserveHref={data.reserve.href}
        inquireHref={data.inquire.href}
      />
    </>
  );
}