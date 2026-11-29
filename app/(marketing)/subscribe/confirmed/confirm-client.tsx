"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { MarketingCard } from "@/components/marketing/page-shell";

type State = "working" | "ok" | "error";

/**
 * Reads the token from the confirmation email link and posts it to the confirm
 * endpoint. The email link points at this page rather than straight at the API
 * so that a mail scanner prefetching the URL cannot confirm a subscription on
 * the reader's behalf.
 */
export function ConfirmClient() {
  const params = useSearchParams();
  const token = params.get("token");
  const [state, setState] = useState<State>("working");
  const [message, setMessage] = useState("");
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    if (!token) {
      setState("error");
      setMessage("This page needs the link from your confirmation email.");
      return;
    }

    fetch("/api/subscribe/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          message?: string;
        };
        if (res.ok && data.ok) {
          setState("ok");
        } else {
          setState("error");
          setMessage(data.message ?? "Could not confirm that link.");
        }
      })
      .catch(() => {
        setState("error");
        setMessage("Network error. Try opening the link again.");
      });
  }, [token]);

  if (state === "working") {
    return (
      <MarketingCard tone="soft" className="w-full p-8 md:p-10">
        <p className="text-sm text-muted-foreground">Confirming your subscription...</p>
      </MarketingCard>
    );
  }

  if (state === "error") {
    return (
      <MarketingCard tone="soft" className="w-full p-8 md:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
          Could not confirm
        </p>
        <h1 className="mt-4 font-heading text-3xl text-foreground">
          That link did not work
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">{message}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/blog">
            <Button rounded="full">Back to the blog</Button>
          </Link>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          You can sign up again from the form at the end of any article.
        </p>
      </MarketingCard>
    );
  }

  return (
    <MarketingCard tone="soft" className="w-full p-8 md:p-10">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
        Subscription confirmed
      </p>
      <h1 className="mt-4 font-heading text-3xl text-foreground">You&apos;re in.</h1>
      <p className="mt-4 text-base leading-7 text-muted-foreground">
        Your email is confirmed. We will write when Wappkit ships something worth
        telling you about &mdash; a new tool for Reddit research, or a workflow
        that saves you a step. A handful of emails a year, not a weekly
        newsletter.
      </p>
      <p className="mt-3 text-base leading-7 text-muted-foreground">
        A welcome note is on its way. Every message carries a one-click
        unsubscribe link, so leaving is as easy as joining.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/tools">
          <Button rounded="full">Browse the tools</Button>
        </Link>
        <Link href="/blog">
          <Button rounded="full" variant="outline">
            Read the blog
          </Button>
        </Link>
      </div>
    </MarketingCard>
  );
}