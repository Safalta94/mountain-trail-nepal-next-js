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
      alt=""
      width={10}
      height={7}
      className="contact-form__caret"
    />
  );
}

/** "2027-11-01" -> "01/11/27" */
function formatDate(value: string) {
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year.slice(-2)}`;
}

function DateControl({ field, id }: { field: ContactFormField; id: string }) {
  const [value, setValue] = useState("");

  return (
    <div className="contact-form__select">
      <Image
        src="/images/contact/calendar.svg"
        alt=""
        width={16}
        height={16}
        className="contact-form__date-icon"
      />
      {/* The native input stays on top (invisible) so the picker and form data still work */}
      <input
        id={id}
        name={field.name}
        type="date"
        required={field.required}
        className="contact-form__date-input"
        onChange={(e) => setValue(e.target.value)}
        onClick={(e) => e.currentTarget.showPicker?.()}
      />
      <span
        className={`${CONTROL_CLASS} contact-form__date-display`}
        aria-hidden="true"
      >
        {value ? formatDate(value) : "01/11/27"}
      </span>
      <Caret />
    </div>
  );
}

function SelectControl({ field, id }: { field: ContactFormField; id: string }) {
  // Starts on the first option ("Wellness Retreats")
  const [value, setValue] = useState(field.options?.[0]?.value ?? "");

  return (
    <div className="contact-form__select">
      <select
        id={id}
        name={field.name}
        required={field.required}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoComplete="off"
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
    return <SelectControl field={field} id={id} />;
  }

  if (field.type === "date") {
    return <DateControl field={field} id={id} />;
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
  // Changing the key remounts the fields, which clears them (including the date text)
  const [resetKey, setResetKey] = useState(0);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: POST new FormData(e.currentTarget) to the enquiry endpoint
    setSent(true);
    setResetKey((key) => key + 1);
  }

  return (
    <>
      <h2 className="contact-form__title">{form.title}</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div key={resetKey} className="contact-form__grid">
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
                  alt=""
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