import * as React from "react";
import Link from "next/link";

import { footerLinks, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { SubscribeForm } from "@/components/forms/subscribe-form";
import { Icons } from "@/components/shared/icons";

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer className={cn("border-t", className)}>
      <div className="container grid max-w-6xl grid-cols-2 gap-6 py-14 md:grid-cols-5">
        {footerLinks.map((section) => (
          <div key={section.title}>
            <span className="text-sm font-medium text-foreground">
              {section.title}
            </span>
            <ul className="mt-4 list-inside space-y-3">
              {section.items?.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-full flex flex-col justify-end rounded-2xl border bg-muted/40 p-6 sm:col-span-1 md:col-span-2">
          <p className="text-sm font-semibold text-foreground">Wappkit</p>
          <p className="mt-2 text-sm text-muted-foreground">
            English-first product pages, simple licensing, and practical docs
            for lightweight desktop and web tools.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Questions about activation or payments? Email{" "}
            <a
              href={`mailto:${siteConfig.mailSupport}`}
              className="font-medium text-foreground underline underline-offset-4"
            >
              {siteConfig.mailSupport}
            </a>
            .
          </p>
          <div className="mt-6">
            <p className="text-sm font-medium text-foreground">
              Get new tools by email
            </p>
            <SubscribeForm source="footer" className="mt-3" />
          </div>
        </div>
      </div>

      <div className="border-t py-4">
        <div className="container max-w-6xl space-y-3">
          {/* Directory badges: kept in the site-wide footer so they show up on
              the homepage and on every product landing page. */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="https://fazier.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Launched on Fazier"
              className="inline-flex shrink-0"
            >
              <img
                src="https://fazier.com/api/v1/public/badges/launch_badges.svg?badge_type=launched&theme=light"
                width={120}
                height={40}
                alt="Fazier badge"
                style={{ height: "auto" }}
              />
            </a>
            <a
              href="https://openhunts.com"
              target="_blank"
              rel="noopener noreferrer"
              title="OpenHunts Club"
              className="inline-flex shrink-0"
            >
              <img
                src="https://cdn.openhunts.com/badges/club.webp"
                width={486}
                height={105}
                alt="OpenHunts Club Member"
                style={{ width: 195, height: "auto" }}
              />
            </a>
          </div>
          {/*
            Trademark disclaimer. Wappkit ships tools that read Reddit, and the
            pages name Reddit throughout; stating the relationship once here
            covers every page without repeating it in each product page.
          */}
          <p className="text-xs leading-5 text-muted-foreground">
            Wappkit is an independent project. It is not affiliated with,
            endorsed by, or sponsored by Reddit, Inc. &quot;Reddit&quot; is a
            trademark of Reddit, Inc. All other product names are the property
            of their respective owners.
          </p>
          <div className="flex items-center justify-between">
            <p className="text-left text-sm text-muted-foreground">
              Served from{" "}
              <Link
                href="https://www.cloudflare.com"
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-4"
              >
                Cloudflare
              </Link>
              . Source available on{" "}
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-4"
              >
                GitHub
              </Link>
              .
            </p>

            <div className="flex items-center gap-3">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-4"
              >
                <Icons.gitHub className="size-5" />
              </Link>
              <ModeToggle />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
