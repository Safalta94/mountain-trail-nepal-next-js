"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { ItineraryPricing } from "@/lib/api/itinerary";
import { BookingBar } from "./booking-bar";

// Static Version: not in the API
const WHY_ITEMS = [
  { label: "Expert local guides", icon: "/images/booking/guides.svg" },
  { label: "Safe and secure journeys", icon: "/images/booking/safe.svg" },
  { label: "Trips made for you", icon: "/images/booking/tailored.svg" },
  { label: "Support throughout your journey", icon: "/images/booking/support.svg" },
];

/** 1110 -> "1,110" */
function formatPrice(price: number) {
  return price.toLocaleString("en-US");
}

/** Largest group size: "4-8 pax" -> 8 */
function getGroupMax(noOfPerson: string) {
  return Number(noOfPerson.match(/\d+/g)?.at(-1));
}

interface BookingCardProps {
  data: ItineraryPricing;
}

export function BookingCard({ data }: BookingCardProps) {
  const [travelers, setTravelers] = useState(1);

  const groups = data.group_prices;
  const maxTravelers = groups.map((g) => getGroupMax(g.no_of_person)).at(-1) ?? 4;
  const travelerOptions = Array.from({ length: maxTravelers }, (_, i) => i + 1);

  const applyDiscount = (price: string | null) =>
    Math.round(Number(price) * (1 - Number(data.discount_percent) / 100));

  // Price per person for the group size, multiplied by the number of travelers
  const getTotal = (count: number) => {
    const group = groups.find((g) => count <= getGroupMax(g.no_of_person));
    return applyDiscount(group ? group.group_price : data.trip_price) * count;
  };

  const originalPrice = Number(data.trip_price);
  const price = applyDiscount(data.trip_price);

  return (
    <>
      <aside id="booking" className="booking__wrap">
        <Reveal className="booking__card">
          <div className="booking__main">
            {price > 0 ? (
              <>
                <div className="booking__price">
                  <p className="booking__eyebrow">Starting from</p>
                  <p className="booking__amount">
                    <span className="booking__amount-value">
                      ${formatPrice(price)}
                    </span>
                    <span className="booking__amount-unit">
                      {price < originalPrice && (
                        <del className="booking__eyebrow booking__amount-original">
                          <span className="sr-only">Original price </span>$
                          {formatPrice(originalPrice)}
                        </del>
                      )}
                      <span className="booking__eyebrow">USD / Person</span>
                    </span>
                  </p>
                </div>

                <div className="booking__contents">
                  <div className="booking__field">
                    <label htmlFor="booking-travelers" className="booking__label">
                      Number of Travelers
                    </label>
                    <div className="booking__select">
                      <select
                        id="booking-travelers"
                        value={travelers}
                        onChange={(e) => setTravelers(Number(e.target.value))}
                      >
                        {travelerOptions.map((count) => (
                          <option key={count} value={count}>
                            {count} pax - USD {formatPrice(getTotal(count))}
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
                      <p className="booking__eyebrow">Estimated Trip Total</p>
                      {/* Static Version: not in the API */}
                      <p className="booking__note">
                        Inclusive of ACAP permits &amp; taxes
                      </p>
                    </div>
                    <div className="booking__total-price">
                      <p className="booking__total-value">
                        USD {formatPrice(getTotal(travelers))}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="booking__price">
                <p className="booking__total-value">Price on request</p>
              </div>
            )}

            {/* Static Version: not in the API */}
            <div className="booking__actions">
              <Button href="/contact" className="w-full" hideIcon>
                <Image
                  src="/images/booking/reserve.svg"
                  alt=""
                  width={20}
                  height={20}
                />
                Reserve Retreat Space
              </Button>

              <Button
                href="/contact"
                variant="secondary"
                className="w-full"
                hideIcon
              >
                <Image
                  src="/images/booking/inquire.svg"
                  alt=""
                  width={17}
                  height={20}
                />
                Inquire Trail Guide
              </Button>
            </div>
          </div>

          <hr className="booking__divider" />

          <div className="booking__why">
            <h3>Why Travel With Us?</h3>
            <ul>
              {WHY_ITEMS.map((item) => (
                <li key={item.label}>
                  <Image src={item.icon} alt="" width={18} height={18} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Desktop: in the sidebar, under the booking card */}
        <BookingCustom className="max-lg:hidden!" />
      </aside>

      {/* Mobile and tablet: last in the section, after the FAQ */}
      <BookingCustom className="lg:hidden!" />

      <BookingBar price={price} reserveHref="/contact" inquireHref="/contact" />
    </>
  );
}

// Static Version: not in the API
function BookingCustom({ className }: { className: string }) {
  return (
    <Reveal className={`booking__custom ${className}`}>
      <div className="booking__custom-text">
        <h3>Need custom dates?</h3>
        <a href="tel:+97714700000">+977 1 4700000</a>
      </div>

      <div className="booking__guide">
        <div className="booking__guide-avatar">
          <Image
            src="/images/booking/guide.jpg"
            alt="Acharya Pasang Gurung"
            fill
            sizes="44px"
          />
        </div>
        <div className="booking__guide-text">
          <p>Acharya Pasang Gurung</p>
          <p>Lead Mindfulness &amp; Sound Master</p>
        </div>
      </div>
    </Reveal>
  );
}
