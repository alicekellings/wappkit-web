"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { MarketingCard } from "@/components/marketing/page-shell";

type State = "working" | "ok" | "error";

/**
 * Unsubscribe link target. Posts the signed token to the unsubscribe endpoint
 * once, on mount, so a mail scanner prefetching the URL does not remove anyone.
 */
export function UnsubscribeClient() {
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
      setMessage("This page needs the link from one of our emails.");
      return;
    }

    fetch("/api/unsubscribe", {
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
          setMessage(data.message ?? "Could not unsubscribe that address.");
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
        <p className="text-sm text-muted-foreground">Removing you from the list...</p>
      </MarketingCard>
    );
  }

  if (state === "error") {
    return (
      <MarketingCard tone="soft" className="w-full p-8 md:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
          Could not unsubscribe
        </p>
        <h1 className="mt-4 font-heading text-3xl text-foreground">
          That link did not work
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">{message}</p>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          You can also reply to any email from us and we will remove you by hand.
        </p>
      </MarketingCard>
    );
  }

  return (
    <MarketingCard tone="soft" className="w-full p-8 md:p-10">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
        Unsubscribed
      </p>
      <h1 className="mt-4 font-heading text-3xl text-foreground">
        You&apos;re off the list
      </h1>
      <p className="mt-4 text-base leading-7 text-muted-foreground">
        Your address has been removed and you will not get any more newsletter
        email from Wappkit. If a message was already queued you might receive one
        more; ignore it and nothing further will follow.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/">
          <Button rounded="full">Back to the site</Button>
        </Link>
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Changed your mind later? The signup form is at the end of any article.
      </p>
    </MarketingCard>
  );
}