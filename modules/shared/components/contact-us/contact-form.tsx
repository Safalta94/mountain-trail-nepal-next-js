"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { ContactFormField, ContactHero } from "@/lib/api/contact";

const CONTROL_CLASS = "contact-form__control";

function Caret() {
  return (
    <Image
      src="/images/contact/caret.svg"
      alt="Dropdown arrow"
      width={10}
      height={7}
      className="contact-form__caret"
    />
  );
}

function FieldControl({ field, id }: { field: ContactFormField; id: string }) {
  if (field.type === "textarea") {
    return (
      <textarea
        id={id}
        name={field.name}
        required={field.required}
        placeholder={field.placeholder}
        className={`${CONTROL_CLASS} contact-form__textarea`}
      />
    );
  }

  if (field.type === "select") {
    return (
      <div className="contact-form__select">
        <select
          id={id}
          name={field.name}
          required={field.required}
          defaultValue={field.options?.[0]?.value}
          className={CONTROL_CLASS}
        >
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <Caret />
      </div>
    );
  }

  if (field.type === "date") {
    return (
      <div className="contact-form__select">
        <Image
          src="/images/contact/calendar.svg"
          alt="Calendar icon"
          width={20}
          height={20}
          className="contact-form__date-icon"
        />
        <input
          id={id}
          name={field.name}
          type="date"
          required={field.required}
          className={`${CONTROL_CLASS} contact-form__date`}
        />
        <Caret />
      </div>
    );
  }

  return (
    <input
      id={id}
      name={field.name}
      type={field.type}
      required={field.required}
      placeholder={field.placeholder}
      className={CONTROL_CLASS}
    />
  );
}

function Field({ field }: { field: ContactFormField }) {
  const id = `contact-${field.name}`;

  return (
    <div
      className={`contact-form__field ${
        field.half ? "contact-form__field--half" : ""
      }`}
    >
      <label htmlFor={id} className="contact-form__label">
        {field.label}
      </label>
      <FieldControl field={field} id={id} />
    </div>
  );
}

export function ContactForm({ form }: { form: ContactHero["form"] }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: POST new FormData(e.currentTarget) to the enquiry endpoint
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <>
      <h2 className="contact-form__title">{form.title}</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-form__grid">
          {form.fields.map((field) => (
            <Field key={field.name} field={field} />
          ))}
        </div>

        <div className="contact-form__footer">
          <Button type="submit" className="contact-form__submit">
            {form.submit_label}
          </Button>

          <p className="contact-form__note" role="status">
            {sent ? (
              form.success_message
            ) : (
              <>
                <Image
                  src="/images/contact/clock.svg"
                  alt="Clock icon"
                  width={10}
                  height={10}
                  className="shrink-0"
                />
                <span>{form.note}</span>
              </>
            )}
          </p>
        </div>
      </form>
    </>
  );
}