import Image from "next/image";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { ContactFormContent, ContactInfo } from "@/lib/api/contact";
import { ContactForm } from "@/modules/shared/components/contact-us/contact-form";

const TITLE = ["Your journey starts", "with a conversation"];

const FORM: ContactFormContent = {
  title: "Tell Us What You're Planning",
  fields: [
    {
      name: "name",
      label: "Full Name (required)",
      type: "text",
      placeholder: "Enter full name",
      required: true,
    },
    {
      name: "email",
      label: "Email Address (required)",
      type: "email",
      placeholder: "Enter your email",
      required: true,
      half: true,
    },
    {
      name: "phone",
      label: "Phone Number (optional)",
      type: "tel",
      placeholder: "Enter your phone number",
      half: true,
    },
    {
      name: "interest",
      label: "What Are You Interested In? (required)",
      type: "select",
      required: true,
      options: [
        { label: "Wellness Retreats", value: "wellness-retreats" },
        { label: "Yoga Retreats", value: "yoga-retreats" },
        { label: "Day Hikes", value: "day-hikes" },
        { label: "Weekend Retreats", value: "weekend-retreats" },
      ],
    },
    {
      name: "date",
      label: "Preferred Travel Date (optional)",
      type: "date",
    },
    {
      name: "message",
      label: "Your Message (required)",
      type: "textarea",
      placeholder: "Tell us about your plans, questions, or preferences…",
      required: true,
    },
  ],
  submit_label: "Prepare My Enquiry",
  note: "We typically respond within 1-2 business days.",
  success_message: "Thank you! We'll be in touch within 1-2 business days.",
};

interface ContactHeroSectionProps {
  contact: ContactInfo | null;
}

export function ContactHeroSection({ contact }: ContactHeroSectionProps) {
  const details = [
    {
      type: "email",
      label: "Email Us",
      value: contact?.email,
      href: contact?.email && `mailto:${contact.email}`,
    },
    {
      type: "phone",
      label: "Call Us",
      value: contact?.phone_1,
      href: contact?.phone_1 && `tel:${contact.phone_1.replace(/[^\d+]/g, "")}`,
    },
    {
      type: "location",
      label: "Our Location",
      value: contact?.address,
    },
  ].filter((d) => d.value);

  return (
    <Section id="contact" className="contact-hero__section">
      <div className="contact-hero__inner">
        <div className="contact-hero__left">
          <Reveal>
            <SectionHeading
              as="h1"
              align="left"
              eyebrow="Let's connect"
              title={contact?.main_title || TITLE}
              className="mb-0 md:mb-0"
            />
          </Reveal>

          {details.length > 0 && (
            <Reveal delay={150}>
              <ul className="contact-hero__list">
                {details.map((d) => {
                  const content = (
                    <>
                      <Image
                        src={`/images/contact/${d.type}.svg`}
                        alt={`${d.label} icon`}
                        width={20}
                        height={20}
                        className="contact-hero__icon"
                      />
                      <span className="contact-hero__detail-text">
                        <span className="contact-hero__detail-label">
                          {d.label}
                        </span>
                        <span className="contact-hero__detail-value">
                          {d.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={d.type}>
                      {d.href ? (
                        <a href={d.href} className="contact-hero__detail">
                          {content}
                        </a>
                      ) : (
                        <div className="contact-hero__detail">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          )}
        </div>

        <Reveal className="contact-form__card" delay={150}>
          <ContactForm form={FORM} />
        </Reveal>
      </div>
    </Section>
  );
}
