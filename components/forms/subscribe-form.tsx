"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/**
 * Newsletter signup form.
 *
 * Kept deliberately plain: one field, one button, one honest promise. The copy
 * avoids "join our newsletter" because that means nothing to a visitor who
 * arrived from a search result; it says what they will get and how often.
 *
 * The `company` input is a honeypot. It is hidden from sight and from the
 * accessibility tree, so only a bot filling every field will touch it.
 */
export function SubscribeForm({
  source,
  className,
}: {
  source: string;
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "loading") return;

    setState("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, company }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };

      if (res.ok && data.ok) {
        setState("ok");
        setMessage("Check your inbox.");
        setEmail("");
      } else {
        setState("error");
        setMessage(data.message ?? "Could not subscribe. Try again later.");
      }
    } catch {
      setState("error");
      setMessage("Network error. Try again later.");
    }
  }

  if (state === "ok") {
    return (
      <p className={cn("text-sm leading-6 text-muted-foreground", className)}>
        {message} We sent a confirmation link &mdash; click it and you are
        subscribed. If it does not arrive in a few minutes, check your spam
        folder.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-2", className)}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Email address"
          className="rounded-full px-4 sm:flex-1"
          data-umami-event="newsletter_email_input"
        />
        <Button
          type="submit"
          rounded="full"
          disabled={state === "loading"}
          data-umami-event="newsletter_submit"
          data-umami-event-source={source}
        >
          {state === "loading" ? "Subscribing..." : "Notify me"}
        </Button>
      </div>

      {/* Honeypot: hidden from sight and from screen readers. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <label>
          Company
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
      </div>

      {state === "error" ? (
        <p className="text-sm text-destructive">{message}</p>
      ) : (
        <p className="text-xs leading-5 text-muted-foreground">
          Occasional notes on Reddit research tools and new Wappkit releases.
          No spam, unsubscribe anytime.
        </p>
      )}
    </form>
  );
}