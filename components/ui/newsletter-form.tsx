"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

interface NewsletterFormProps {
  placeholder: string;
  buttonLabel: string;
}

export function NewsletterForm({ placeholder, buttonLabel }: NewsletterFormProps) {
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: connect to newsletter endpoint
    setEmail("");
  }

  return (
    <form className="footer__form" onSubmit={handleSubmit}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <Button type="submit" variant="glass">
        {buttonLabel}
      </Button>
    </form>
  );
}