import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Check,
  CreditCard,
  Download,
  FileDown,
  KeyRound,
  Lock,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

import { getToolBySlug, tools } from "@/lib/tools";
import { constructMetadata } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TrackedDownloadLink } from "@/components/analytics/tracked-download-link";
import { DesktopOnlyCheckout } from "@/components/forms/desktop-only-checkout";
import { PlatformNotice } from "@/components/marketing/platform-notice";

export const dynamicParams = false;

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    return constructMetadata({ title: "Tool Not Found | Wappkit" });
  }

  return constructMetadata({
    title: `${tool.seoTitle ?? tool.name} | Wappkit`,
    description: tool.shortDescription,
  });
}

type ToolMarketingContent = {
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  trustPoints: string[];
  stats: Array<{
    label: string;
    value: string;
  }>;
  showcaseItems: Array<{
    label: string;
    description: string;
    locked?: boolean;
  }>;
  freeFeatures: string[];
  proFeatures: string[];
  workflow: Array<{
    title: string;
    description: string;
  }>;
  assurances: Array<{
    title: string;
    description: string;
  }>;
  faq: Array<{
    question: string;
    answer: string;
  }>;
  workspacePrimaryLabel: string;
  workspacePrimaryDescription: string;
  workspaceSecondaryLabel: string;
  workspaceSecondaryDescription: string;
  freeSectionTitle: string;
  proSectionTitle: string;
  finalCtaTitle: string;
  finalCtaDescription: string;
};

function getToolMarketingContent(
  tool: (typeof tools)[number],
): ToolMarketingContent {
  if (tool.slug === "ai-ecom-visual-studio") {
    return {
      eyebrow: "E-commerce product image studio",
      heroTitle:
        "Prepare cleaner product photos for marketplaces without rebuilding the workflow every time.",
      heroDescription:
        "AI E-commerce Visual Studio helps sellers remove backgrounds, compose product shots on clean scenes, enhance output, clean metadata, and export marketplace or social sizes from a Windows desktop app.",
      trustPoints: [
        "Start free with single-image cleanup and 100 batch removals",
        "Unlock unlimited batch work when catalog volume grows",
        "Export original, marketplace, and social sizes in one desktop app",
      ],
      stats: [
        {
          label: "Core task",
          value: "Background removal",
        },
        {
          label: "Batch flow",
          value: "Remove + replace",
        },
        {
          label: "Output targets",
          value: "Marketplace + social",
        },
      ],
      showcaseItems: [
        {
          label: "Product cutout",
          description:
            "Remove the original background and export transparent PNG or clean listing-ready images.",
        },
        {
          label: "Background replacement",
          description:
            "Place one or many product images onto a chosen background with simple position and scale controls.",
        },
        {
          label: "Export presets",
          description:
            "Create original-size, Amazon, Shopify, Instagram, and Facebook output sets without resizing by hand.",
        },
      ],
      freeFeatures: [
        "Single-image background removal and preview",
        "100 free batch background removals",
        "Transparent PNG and current-size result saving",
        "Clear EXIF / metadata when saving a finished image",
        "Temporary output folder for cleaner file handling",
      ],
      proFeatures: [
        "Unlimited batch background removal for product queues",
        "Batch background replacement with shared scene settings",
        "Marketplace and social export presets",
        "Optional image enhancement and Smart Product Optimize",
        "License retrieval and activation through Wappkit",
      ],
      workflow: [
        {
          title: "Load product photos",
          description:
            "Start with one hero image or bulk-add a batch of catalog photos that need the same cleanup flow.",
        },
        {
          title: "Remove or replace the background",
          description:
            "Use cutout mode for transparent assets, or compose the product onto a chosen background for listing and campaign images.",
        },
        {
          title: "Export clean deliverables",
          description:
            "Save current-size results or export preset sizes for Amazon, Shopify, and social channels with metadata cleanup enabled.",
        },
      ],
      assurances: [
        {
          title: "Local-first image workflow",
          description:
            "Core image editing runs on the Windows PC. Wappkit is used for license validation, recovery, and update checks rather than routing product photos through a web editor.",
        },
        {
          title: "Controls that stay practical",
          description:
            "Choose a clean color or a background image, then adjust product placement and scale before exporting. The goal is a repeatable listing workflow, not a decorative template editor.",
        },
        {
          title: "Review before publishing",
          description:
            "Export presets speed up common output sizes, but marketplace image policies can change. Review the finished image against the current listing requirements before publishing.",
        },
      ],
      faq: [
        {
          question: "What can I do before buying Pro?",
          answer:
            "Free mode includes single-image background removal, previewing, transparent PNG output, current-size result saving, and 100 batch background removals. Use it on real listing images before deciding whether unlimited batch workflows and Pro tools are worth unlocking.",
        },
        {
          question: "Does it support batch processing?",
          answer:
            "Yes. Free mode includes 100 batch background removals. Pro unlocks unlimited batch background removal and batch background replacement for repeated catalog work.",
        },
        {
          question: "Are my product photos uploaded to a web editor?",
          answer:
            "Core image processing happens in the desktop app on the Windows PC. Internet access is used for optional license activation, license recovery, and update checks.",
        },
        {
          question: "Can I use the export presets for Amazon or Shopify?",
          answer:
            "Yes. The presets create common working sizes for marketplace and social workflows. They do not replace the seller's final review of each platform's current image rules.",
        },
        {
          question: "Where are results saved?",
          answer:
            "The app keeps its working results in a local temporary workspace until you choose Save Result or Export All, so source folders do not get mixed with unfinished files by default.",
        },
      ],
      workspacePrimaryLabel: "Product cleanup",
      workspacePrimaryDescription:
        "Remove backgrounds, preview results, and keep output focused on listing quality.",
      workspaceSecondaryLabel: "Batch composition",
      workspaceSecondaryDescription:
        "Apply shared background and export settings across product queues.",
      freeSectionTitle: "Start with useful product image cleanup",
      proSectionTitle: "Unlock unlimited batch and marketplace output workflows",
      finalCtaTitle:
        "Start with a real product image and 100 free batch removals.",
      finalCtaDescription:
        "Download the Windows app, test the free cleanup workflow on real listing photos, and move to Pro only when unlimited batch processing, background replacement, enhancement, or export presets become useful.",
    };
  }

  if (tool.slug === "reddit-toolbox") {
    return {
      eyebrow: "Windows Reddit research software",
      heroTitle: "A Reddit research table you can filter and export.",
      heroDescription:
        "Reddit Toolbox is a Windows desktop app for researching communities, not a replacement for reading comment threads. Search subreddits, collect up to 100 posts from each of two communities per run, filter the table, and export post data to CSV or Markdown.",
      trustPoints: [
        "Free tier never expires",
        "20 scrapes, 5 author lookups and 5 AI analyses per day",
        "No Wappkit account or web dashboard",
      ],
      stats: [
        {
          label: "Free tier",
          value: "20 scrapes / day",
        },
        {
          label: "Per run",
          value: "2 subreddits x 100 posts",
        },
        {
          label: "Pro unlock",
          value: "$9 one-time",
        },
      ],
      showcaseItems: [
        {
          label: "Subreddit search",
          description:
            "Search by keyword to find communities, then collect posts into one sortable table.",
        },
        {
          label: "CSV and Markdown export",
          description:
            "Filter the table before exporting post fields. Free exports stop at 100 rows.",
        },
        {
          label: "Analysis, media and alerts",
          description:
            "Pro adds analysis views, image and video downloads, and up to five keyword alerts.",
          locked: true,
        },
      ],
      freeFeatures: [
        "Unlimited subreddit search",
        "20 post scrapes, 5 author lookups and 5 AI analyses per day",
        "Two subreddits and up to 100 posts per subreddit per run",
        "CSV or Markdown export capped at 100 rows",
      ],
      proFeatures: [
        "Removes the daily scrape, export and analysis limits",
        "Adds post and subreddit analysis views",
        "Downloads post images and Reddit video when ffmpeg is available",
        "Adds up to five keyword alerts, checked as often as every five minutes while the app is open",
      ],
      workflow: [
        {
          title: "Search for the right communities",
          description:
            "Search subreddits by keyword and start with two communities that match one research question, not a list of vaguely related subs.",
        },
        {
          title: "Collect and filter posts",
          description:
            "Pull up to 100 posts from each subreddit, then sort or filter the table by keyword, score and date.",
        },
        {
          title: "Export post data",
          description:
            "Save the filtered table as CSV or Markdown, up to 100 rows on the free tier, then add your own tags after export.",
        },
      ],
      assurances: [
        {
          title: "Read-only by design",
          description:
            "The app does not post, vote, comment or message. It reads public RSS by default; an optional browser cookie adds scores and comment counts and stays on the device.",
        },
        {
          title: "Local workflow, visible requests",
          description:
            "Collection runs on your Windows machine, but requests still go to Reddit and your IP is visible to Reddit, just as it is in a browser.",
        },
        {
          title: "Post-level research, not a comment archive",
          description:
            "Exports cover post fields. For a cleaner public thread and loaded comments in Markdown, use the Reddit Reader extension instead.",
        },
      ],
      faq: [
        {
          question: "Is Reddit Toolbox a Reddit reader?",
          answer:
            "No. It collects and exports post lists for research. For a cleaner public thread in the browser, use Reddit Reader. Toolbox does not export full comment threads.",
        },
        {
          question: "What does the free version include?",
          answer:
            "Subreddit search is unlimited. The free tier also covers 20 post scrapes per day, two subreddits and 100 posts per run, 5 author lookups, 5 AI analyses with your own key, and CSV or Markdown exports capped at 100 rows.",
        },
        {
          question: "What unlocks after purchase?",
          answer:
            "Pro removes the scrape, export and analysis limits, and adds post image downloads, video download, post and subreddit analysis, and up to 5 keyword alerts checked as often as every 5 minutes while the app is open.",
        },
        {
          question: "Do I need a Wappkit account to use the paid version?",
          answer:
            "No. You buy once, receive a license key, and activate it directly inside the desktop app.",
        },
        {
          question: "What if I lose the license key?",
          answer:
            "Use the Wappkit retrieval flow with the original order details and purchase email to get the key again.",
        },
      ],
      workspacePrimaryLabel: "Post collection table",
      workspacePrimaryDescription:
        "Search communities, collect up to 100 posts each, and filter the result locally.",
      workspaceSecondaryLabel: "Analysis, media and alerts",
      workspaceSecondaryDescription:
        "Pro modules unlock inside the same desktop app; no separate dashboard.",
      freeSectionTitle: "Free tier: enough to test a real research pass",
      proSectionTitle: "Pro: remove the limits, add analysis and alerts",
      finalCtaTitle:
        "Start with the free post collector, then unlock Pro only if the limits block your research.",
      finalCtaDescription:
        "Download the Windows app, run one research pass on two communities, and compare the free limits with the job you need to finish. The $9 licence is one-time; no subscription or Wappkit account.",
    };
  }

  if (tool.slug === "wappkit-app-setup") {
    return {
      eyebrow: "Windows setup desktop tool",
      heroTitle: "Set up a Windows PC faster without overbuilding the workflow.",
      heroDescription:
        "Wappkit App Setup helps users start with practical starter packs, queue missing apps, and keep WinGet repair or premium maintenance tools close when they need them.",
      trustPoints: [
        "Starter packs work before any upgrade",
        "Find Apps helps build the install list faster",
        "Premium unlock stays inside the desktop app",
      ],
      stats: [
        {
          label: "Free mode",
          value: "Starter packs + app queue",
        },
        {
          label: "Premium unlock",
          value: "Profiles and maintenance",
        },
        {
          label: "Activation model",
          value: "License key inside the app",
        },
      ],
      showcaseItems: [
        {
          label: "Starter packs",
          description:
            "Choose a baseline setup pack and immediately see what is missing on the current machine.",
        },
        {
          label: "Find Apps",
          description:
            "Search supported or WinGet-backed apps and move them into the install queue without rebuilding the list by hand.",
        },
        {
          label: "Premium maintenance tools",
          description:
            "Profiles, diagnostics, copy commands, and WinGet maintenance stay locked until a valid license is activated.",
          locked: true,
        },
      ],
      freeFeatures: [
        "Starter packs for common Windows setup flows",
        "Supported app search and queue building",
        "Install queue execution",
        "Direct WinGet download help",
        "Inline WinGet install or repair help",
      ],
      proFeatures: [
        "Save and load app setup profiles",
        "Copy install commands for repeatable workflows",
        "Run diagnostics and open the diagnostics folder",
        "Copy fix commands, reset WinGet sources, and upgrade apps via WinGet",
      ],
      workflow: [
        {
          title: "Download the desktop app",
          description:
            "Start with the free setup workflow and use starter packs or Find Apps on a real Windows machine.",
        },
        {
          title: "Build the install list quickly",
          description:
            "Use packs and search together to queue the apps you actually need instead of reinstalling everything blindly.",
        },
        {
          title: "Unlock Premium only if the workflow earns it",
          description:
            "Buy once on Wappkit, paste the key inside the app, and unlock profiles or maintenance shortcuts on that device.",
        },
      ],
      assurances: [
        {
          title: "Free mode stays useful",
          description:
            "The core setup workflow does not disappear behind a license wall, which makes evaluation clearer and support lighter.",
        },
        {
          title: "Premium is reserved for repeatable admin work",
          description:
            "Profiles, diagnostics, and WinGet maintenance tools are positioned as workflow upgrades, not basic usability fixes.",
        },
        {
          title: "Support and recovery stay on Wappkit",
          description:
            "License retrieval, privacy details, activation docs, and direct support live on the same domain as the product page.",
        },
      ],
      faq: [
        {
          question: "What does the free version include?",
          answer:
            "Free mode includes starter packs, Find Apps search, install queue execution, and direct WinGet install or repair help.",
        },
        {
          question: "What unlocks after purchase?",
          answer:
            "Premium unlocks saved profiles, command export, diagnostics, WinGet source reset, and upgrade workflows inside the desktop app.",
        },
        {
          question: "Do I need a web account to use Premium?",
          answer:
            "No. Customers buy on Wappkit, receive a license key, and activate directly inside the app.",
        },
        {
          question: "What if I lose the key later?",
          answer:
            "Use the Wappkit retrieval flow with the original order details and purchase email to recover the license key.",
        },
      ],
      workspacePrimaryLabel: "Starter packs",
      workspacePrimaryDescription:
        "Free setup entry point for fresh PCs and baseline installs.",
      workspaceSecondaryLabel: "Premium tools",
      workspaceSecondaryDescription:
        "Profiles, diagnostics, and maintenance shortcuts unlock only after activation.",
      freeSectionTitle: "Handle the core setup flow for free",
      proSectionTitle: "Upgrade when repeatable workflows matter",
      finalCtaTitle:
        "Use the free setup flow first, then unlock Premium only when it saves you real time.",
      finalCtaDescription:
        "That keeps the product easy to try on a messy or fresh Windows machine, while still giving power users a clear path to advanced admin-style tools.",
    };
  }

  if (tool.slug === "leadharvester") {
    return {
      eyebrow: "Free local lead generation",
      heroTitle:
        "Turn Google Maps search results into clean, de-duplicated lead lists on your own desktop.",
      heroDescription:
        "Wappkit LeadHarvester collects business name, category, address, phone, website, rating, review count and coordinates for every listing under a Maps search - then optionally pulls contact emails from each business website. Bulk niche x city queries, one CSV per job, merge with duplicate removal. Free forever, no account.",
      trustPoints: [
        "Free edition is fully functional and never expires",
        "Auto license on first launch raises the per-job limit to 2,000 queries",
        "Everything runs locally - results never leave your disk",
      ],
      stats: [
        {
          label: "Core task",
          value: "Maps to CSV",
        },
        {
          label: "Columns",
          value: "30+ per listing",
        },
        {
          label: "Price",
          value: "Free forever",
        },
      ],
      showcaseItems: [
        {
          label: "Bulk queries",
          description:
            "Paste a list of niche + city searches, or use the built-in niche x city builder.",
        },
        {
          label: "Email discovery",
          description:
            "Optionally visit each business website and pull contact addresses into the same row.",
        },
        {
          label: "Merge and de-duplicate",
          description:
            "Combine several finished jobs into one list; repeats are removed automatically.",
        },
      ],
      freeFeatures: [
        "Up to 200 queries per job (2,000 with the free auto license)",
        "30+ columns per listing including coordinates and review counts",
        "Optional email discovery from business websites",
        "Merge finished jobs into one de-duplicated CSV",
        "Stop a run early and keep everything found so far",
      ],
      proFeatures: [
        "Quality filters: minimum rating, minimum review count, website / phone required",
        "Skip businesses already captured in earlier jobs (cross-job de-duplication)",
        "The CSV is cleaned automatically when the job finishes",
        "Pro is optional - the free edition stays fully functional and never expires",
      ],
      workflow: [
        {
          title: "Type your niche and city",
          description:
            "One query per line, or build a niche x city matrix with two clicks.",
        },
        {
          title: "Run and watch it fill",
          description:
            "Results stream into the jobs table with a live count; stop anytime and keep partial results.",
        },
        {
          title: "Download your CSV",
          description:
            "Open in Excel, feed your outreach tool, or merge several jobs into one list.",
        },
      ],
      assurances: [
        {
          title: "No signup, no credits",
          description:
            "The free edition is fully functional with no account or trial clock.",
        },
        {
          title: "Privacy first",
          description:
            "No telemetry. The only network traffic is Google Maps itself, the license server, and the one-time browser engine download.",
        },
        {
          title: "Runs locally",
          description:
            "Nothing is a cloud service - your lead lists stay on your disk.",
        },
      ],
      faq: [
        {
          question: "Is it really free?",
          answer:
            "Yes. The free edition is fully functional and never expires. A free license key (fetched automatically on first launch) raises the per-job query limit from 200 to 2,000. Pro filters (quality thresholds and cross-job de-duplication) are an optional $9 one-time upgrade for heavy users.",
        },
        {
          question: "Do I need an account?",
          answer:
            "No. No signup, no email, no credits. The app requests one free license key per device on first launch.",
        },
        {
          question: "Why do the first results take about a minute?",
          answer:
            "The map loads and scrolls before the first listings parse. After that the count climbs steadily - you can stop anytime and keep what was found.",
        },
        {
          question: "What if every query fails?",
          answer:
            "You are rate limited by Google. Wait ten minutes or add a proxy in the Advanced tab - residential or mobile works better than datacenter.",
        },
      ],
      workspacePrimaryLabel: "Queries tab",
      workspacePrimaryDescription:
        "Type searches or build a niche x city matrix, then press Start - the jobs table shows a live count.",
      workspaceSecondaryLabel: "License tab",
      workspaceSecondaryDescription:
        "Shows your device key and status; the free key is fetched automatically on first launch.",
      freeSectionTitle: "What you get in the free edition",
      proSectionTitle: "Pro filters - $9 one-time (launch price)",
      finalCtaTitle: "Build your first local lead list in the next five minutes.",
      finalCtaDescription:
        "Download the desktop app, type one niche and one city, and watch the list fill itself.",
    };
  }

  if (tool.slug === "commentlens") {
    return {
      eyebrow: "YouTube comment exporter for Windows",
      heroTitle: "Export YouTube comments to CSV or Excel in two clicks.",
      heroDescription:
        "CommentLens saves the publicly visible comments of any YouTube video to a clean spreadsheet: replies, likes, pinned and creator-hearted flags, plus a direct link to every comment. Paste one or more links, click Fetch comments, filter or sort the results, then export to CSV or a formatted Excel workbook.",
      trustPoints: [
        "Free trial: export up to 30 comments per run to CSV",
        "$3.99 one-time for the full version — no subscription",
        "Runs locally: no login, no API key, no telemetry",
      ],
      stats: [
        {
          label: "Core task",
          value: "YouTube to CSV / Excel",
        },
        {
          label: "Export",
          value: "CSV + Excel (.xlsx)",
        },
        {
          label: "Price",
          value: "$3.99 one-time",
        },
      ],
      showcaseItems: [
        {
          label: "Every comment, not just the first page",
          description:
            "Pages through the comment section the same way your browser does and follows \"Show more replies\" to collect replies too.",
        },
        {
          label: "Top comments or Newest first",
          description:
            "Both YouTube sort orders are built in — find the most-liked comments or the freshest reactions.",
        },
        {
          label: "Filter and sort before exporting",
          description:
            "Search inside the collected comments and sort by likes, replies or date.",
        },
        {
          label: "Rich, tidy columns",
          description:
            "Video title, comment text, author, likes, reply count, published time, pinned, creator-hearted, comment link and IDs.",
        },
        {
          label: "Batch several videos",
          description:
            "Paste as many links as you like — watch, youtu.be, Shorts and live links all work.",
        },
      ],
      freeFeatures: [
        "Collect up to 30 comments per run (CommentLens Trial)",
        "CSV export (UTF-8, opens cleanly in Excel or Google Sheets)",
        "Replies, likes, pinned and creator-hearted flags included",
        "Runs locally — no login, no API key, no telemetry",
      ],
      proFeatures: [
        "No comment limit — collect as many comments as the video exposes",
        "Formatted Excel (.xlsx) export: frozen header, auto-filter, clickable links",
        "Batch several video links in one run",
        "Free 1.x updates",
        "One-time $3.99 — no subscription",
      ],
      workflow: [
        {
          title: "Paste your YouTube links",
          description:
            "One or more videos — watch, youtu.be, Shorts and live links all work.",
        },
        {
          title: "Click Fetch comments",
          description:
            "Choose Top comments or Newest first, keep replies on, and set a max per video if you want.",
        },
        {
          title: "Filter, sort and export",
          description:
            "Search or sort the results, then save a CSV or a formatted Excel workbook.",
        },
      ],
      assurances: [
        {
          title: "Private by design",
          description:
            "CommentLens runs entirely on your PC. No account, no YouTube or Google login, no API key, no telemetry — nothing is uploaded to us.",
        },
        {
          title: "Reads only public comments",
          description:
            "It only sees what is publicly visible on YouTube video pages. It never signs in, never touches private data, and never likes, replies or posts.",
        },
        {
          title: "Windows 10 / 11 (64-bit)",
          description:
            "A lightweight desktop app. It uses your system proxy automatically, or you can set a custom proxy in Settings.",
        },
      ],
      faq: [
        {
          question: "Is there a free trial?",
          answer:
            "Yes — CommentLens Trial collects up to 30 comments per run and exports to CSV. The full version is a one-time $3.99 with no comment limit and formatted Excel export.",
        },
        {
          question: "Do I need a YouTube API key or a Google login?",
          answer:
            "No. CommentLens uses no API key and never asks you to sign in.",
        },
        {
          question: "Does it include replies?",
          answer:
            "Yes — \"Include replies\" is on by default. Replies are marked as Reply in the export, with the parent comment ID.",
        },
        {
          question: "Why are some comments missing?",
          answer:
            "YouTube hides comments it holds for review or marks as spam, and creators can turn comments off. CommentLens can only export what is publicly visible.",
        },
        {
          question: "Is CommentLens affiliated with YouTube?",
          answer:
            "No. CommentLens is an independent product and is not affiliated with, endorsed by, or sponsored by Google LLC or YouTube.",
        },
      ],
      workspacePrimaryLabel: "Main window",
      workspacePrimaryDescription:
        "Paste video links, press Fetch comments, then filter and export to CSV or Excel.",
      workspaceSecondaryLabel: "Settings",
      workspaceSecondaryDescription:
        "Include replies, pause between comment pages, max comments, and system or custom proxy.",
      freeSectionTitle: "CommentLens Trial — free",
      proSectionTitle: "CommentLens Full — $3.99 one-time",
      finalCtaTitle: "Turn any YouTube comment section into a spreadsheet.",
      finalCtaDescription:
        "Download the free trial, export up to 30 comments, then unlock the full version for $3.99 if it saves you time.",
    };
  }

  if (tool.slug === "locallens") {
    return {
      eyebrow: "Google Maps business lead extractor for Windows",
      heroTitle: "Turn a Google Maps search into a clean lead list in seconds.",
      heroDescription:
        "LocalLens is a lightweight Windows desktop app that collects the publicly visible details of local businesses on Google Maps into a clean table: name, category, address, phone, website, rating and reviews. Type a business type and a city, choose up to 500 results, filter or sort the list, then export to CSV or a formatted Excel workbook.",
      trustPoints: [
        "Free trial: export up to 20 listings per search to CSV",
        "$3.99 one-time for the full version — no subscription",
        "Portable .exe: no install, no admin rights, data stays on your PC",
      ],
      stats: [
        {
          label: "Core task",
          value: "Google Maps to CSV / Excel",
        },
        {
          label: "Export",
          value: "CSV + Excel (.xlsx)",
        },
        {
          label: "Price",
          value: "$3.99 one-time",
        },
      ],
      showcaseItems: [
        {
          label: "Keyword + location search",
          description:
            "Search any business type in any city, state, postcode or country — or leave the location empty to search worldwide.",
        },
        {
          label: "Up to 500 listings per search",
          description:
            "Pick 20, 40, 60, 100, 150, 200, 300 or 500 results. Listings load page by page while you watch, and duplicates are removed automatically.",
        },
        {
          label: "Filter and sort before exporting",
          description:
            "Narrow the table with a live text filter and sort by rating, reviews, name or category.",
        },
        {
          label: "Rich, tidy columns",
          description:
            "Business name, category, address, phone, website, rating, reviews, price level, coordinates, Google Maps link and Place ID.",
        },
        {
          label: "Optional public email lookup",
          description:
            "Off by default. Turn it on and LocalLens checks each business's own website, recording a contact email only if the business publishes one there.",
        },
      ],
      freeFeatures: [
        "Collect up to 20 listings per search (LocalLens Trial)",
        "CSV export (UTF-8, opens cleanly in Excel or Google Sheets)",
        "Keyword + location search, filter, sort, copy rows and optional email lookup",
        "Portable single .exe — no install, no admin rights",
      ],
      proFeatures: [
        "Up to 500 listings per search (20–500, loaded page by page)",
        "Formatted Excel (.xlsx) export: frozen header, auto-filter, clickable links",
        "Free 1.x updates",
        "One-time $3.99 — no subscription",
      ],
      workflow: [
        {
          title: "Type a business type",
          description:
            "For example coffee shop, dentist, plumber or real estate agency.",
        },
        {
          title: "Add a location",
          description:
            "A city, state, postcode or country — or leave it empty to search worldwide, and pick how many results you want.",
        },
        {
          title: "Search and export",
          description:
            "Filter or sort the results, then save a CSV or a formatted Excel workbook.",
        },
      ],
      assurances: [
        {
          title: "Your data stays on your PC",
          description:
            "No account, no Google login, no API key, no subscription. Results are held in memory and only written to the file you choose when you export.",
        },
        {
          title: "Reads only public listings",
          description:
            "LocalLens only reads the publicly visible Google Maps listings any visitor can see. It never logs in, never bypasses any access control and never sells data.",
        },
        {
          title: "Windows 10 / 11 (64-bit)",
          description:
            "A portable desktop app — no installation and no administrator rights. It uses your Windows system proxy automatically, or you can set a custom HTTP or SOCKS proxy in Settings.",
        },
      ],
      faq: [
        {
          question: "Is there a free trial?",
          answer:
            "Yes — LocalLens Trial collects up to 20 listings per search and exports to CSV. The full version is a one-time $3.99 with up to 500 listings per search and formatted Excel export.",
        },
        {
          question: "Do I need a Google Maps API key or a Google account?",
          answer:
            "No. LocalLens reads the same publicly visible listings a visitor sees on Google Maps — no API key, no account, no login.",
        },
        {
          question: "How many results can I get?",
          answer:
            "Choose up to 500 per search. Google Maps decides how many listings exist for your keyword and area, so a narrow search may return fewer.",
        },
        {
          question: "Is email lookup included?",
          answer:
            "Yes — it is an optional switch in Settings, off by default. It only records an email address that the business publishes on its own website.",
        },
        {
          question: "Why do some rows have no phone or website?",
          answer:
            "Because the business has not published them on its Google Maps listing. LocalLens never invents data.",
        },
        {
          question: "Is LocalLens affiliated with Google?",
          answer:
            "No. LocalLens is an independent product and is not affiliated with, endorsed by or sponsored by Google LLC. Google Maps is a trademark of Google LLC.",
        },
      ],
      workspacePrimaryLabel: "Main window",
      workspacePrimaryDescription:
        "Enter a business type and a location, then search, filter and export to CSV or Excel.",
      workspaceSecondaryLabel: "Settings",
      workspaceSecondaryDescription:
        "Proxy, result language and region, pause between pages, and the optional website email lookup.",
      freeSectionTitle: "LocalLens Trial — free",
      proSectionTitle: "LocalLens Full — $3.99 one-time",
      finalCtaTitle: "Turn a Google Maps search into a spreadsheet.",
      finalCtaDescription:
        "Get LocalLens on Gumroad for $3.99 one-time — or start with the free trial and export up to 20 listings to CSV.",
    };
  }
  if (tool.slug === "reviewlens") {
    return {
      eyebrow: "Steam review exporter for Windows",
      heroTitle: "Export any Steam game's public reviews to CSV or Excel.",
      heroDescription:
        "ReviewLens is a lightweight Windows desktop app that collects the publicly visible reviews of any Steam game into a clean table: recommendation, language, playtime, helpful votes, the full review text and more. Paste an App ID or the store page URL, fetch up to 20,000 reviews, filter or sort the list, then export to CSV or a formatted Excel workbook.",
      trustPoints: [
        "Free trial: export up to 30 reviews per run to CSV",
        "$3.99 one-time for the full version — no subscription",
        "No Steam login, no API key, no telemetry — runs locally on your PC",
      ],
      stats: [
        {
          label: "Core task",
          value: "Steam reviews to CSV / Excel",
        },
        {
          label: "Export",
          value: "CSV + Excel (.xlsx)",
        },
        {
          label: "Price",
          value: "$3.99 one-time",
        },
      ],
      showcaseItems: [
        {
          label: "Up to 20,000 reviews per export",
          description:
            "ReviewLens pages through Steam's public review feed, 100 reviews per page, and keeps going until it reaches the number you asked for.",
        },
        {
          label: "Choose which reviews",
          description:
            "All reviews, positive only or negative only; all reviewers, Steam purchases only or non-Steam purchases only; all languages or one of 14 common languages.",
        },
        {
          label: "Four orders",
          description:
            "Most recent first pages through the game's whole review history. Most helpful, recently updated and funniest first look back 30–365 days, as Steam allows.",
        },
        {
          label: "25 tidy columns",
          description:
            "Recommendation, language, review text, hours total / at review / last two weeks, helpful and funny votes, comments, weighted score, dates, purchase, Early Access, Steam Deck and refunded flags, developer response and a link to every review.",
        },
        {
          label: "Filter and sort before exporting",
          description:
            "Search inside the reviews you collected (for example update, farm or multiplayer) and sort by helpful votes, hours, comments or date.",
        },
      ],
      freeFeatures: [
        "Collect up to 30 reviews per export (ReviewLens Trial)",
        "CSV export (UTF-8, opens cleanly in Excel or Google Sheets)",
        "App ID or store URL search, review type, reviewer, language and order filters",
        "Portable single .exe — no install, no admin rights",
      ],
      proFeatures: [
        "Up to 20,000 reviews per export (100 per page)",
        "Formatted Excel (.xlsx) export: frozen header, auto-filter, wrapped review text, clickable links",
        "All four orders, review-type / reviewer / language filters and instant filter & sort",
        "Free 1.x updates",
        "One-time $3.99 — no subscription",
      ],
      workflow: [
        {
          title: "Paste an App ID or store URL",
          description:
            "Copy the number after /app/ from the game's Steam store page, or paste the whole URL — for example https://store.steampowered.com/app/413150/Stardew_Valley/",
        },
        {
          title: "Pick how many and press Fetch reviews",
          description:
            "Choose review type, reviewer, language and order in Settings, then fetch up to the number of reviews you asked for.",
        },
        {
          title: "Filter, sort and export",
          description:
            "Search or sort the results, then save a CSV or a formatted Excel workbook.",
        },
      ],
      assurances: [
        {
          title: "Private by design",
          description:
            "ReviewLens runs entirely on your PC. No Steam login, no API key, no telemetry — nothing is uploaded to us.",
        },
        {
          title: "Reads only public reviews",
          description:
            "It calls Steam's own public Web API, the same public review feed Steam's store pages use. It never signs in, never posts, votes or replies, and never touches private data.",
        },
        {
          title: "Windows 10 / 11 (64-bit)",
          description:
            "A portable desktop app — no installation and no administrator rights. It uses your Windows system proxy automatically, or you can set a custom HTTP proxy in Settings.",
        },
      ],
      faq: [
        {
          question: "Is there a free trial?",
          answer:
            "Yes — ReviewLens Trial exports up to 30 reviews per run to CSV. The full version is a one-time $3.99 with up to 20,000 reviews per export and formatted Excel export.",
        },
        {
          question: "Do I need a Steam API key or a Steam login?",
          answer:
            "No. ReviewLens calls Steam's public review API without any key, developer account or sign-in.",
        },
        {
          question: "Which games are supported?",
          answer:
            "Any released Steam game (or DLC / software) that has public reviews. Paste its store page URL — the number after /app/ is the App ID — or type the number.",
        },
        {
          question: "Can I export only negative reviews, or only one language?",
          answer:
            "Yes. In Settings choose Review type (all / positive / negative), Reviewer (all / Steam purchases only / non-Steam), Language and Order before fetching.",
        },
        {
          question: "Why does the date range look odd in Most helpful first?",
          answer:
            "Steam's Helpful order only serves reviews from the last 30–365 days. For the complete history newest-first, use Most recent first.",
        },
        {
          question: "Is ReviewLens affiliated with Valve or Steam?",
          answer:
            "No. ReviewLens is an independent product and is not affiliated with, endorsed by or sponsored by Valve Corporation. Steam is a trademark of Valve Corporation.",
        },
      ],
      workspacePrimaryLabel: "Main window",
      workspacePrimaryDescription:
        "Paste an App ID or store URL, press Fetch reviews, then filter and export to CSV or Excel.",
      workspaceSecondaryLabel: "Settings",
      workspaceSecondaryDescription:
        "Review type, reviewer, language, order, max reviews, pause between pages, and system or custom proxy.",
      freeSectionTitle: "ReviewLens Trial — free",
      proSectionTitle: "ReviewLens Full — $3.99 one-time",
      finalCtaTitle: "Turn a Steam game's reviews into a spreadsheet.",
      finalCtaDescription:
        "Get ReviewLens on Gumroad for $3.99 one-time — or start with the free trial and export up to 30 reviews to CSV.",
    };
  }
  return {
    eyebrow: `${tool.category} tool`,
    heroTitle: tool.name,
    heroDescription: tool.longDescription,
    trustPoints: [
      `${tool.platform} delivery`,
      tool.status === "live"
        ? "Product page is available now"
        : "Product page reserved for launch",
      "Shared docs and licensing support on Wappkit",
    ],
    stats: [
      {
        label: "Status",
        value: tool.status === "live" ? "Live" : "Coming soon",
      },
      {
        label: "Category",
        value: tool.category,
      },
      {
        label: "Platform",
        value: tool.platform,
      },
    ],
    showcaseItems: tool.features.map((feature, index) => ({
      label: feature,
      description: tool.featureNotes?.[index] ?? tool.availabilityNote,
    })),
    freeFeatures: tool.features,
    proFeatures: [
      "Shared Wappkit product page and support flow",
      "License-based upgrade path when checkout is enabled",
      "Future launch copy can be added without changing the structure",
    ],
    workflow: [
      {
        title: "Open the product page",
        description: tool.shortDescription,
      },
      {
        title: "Read the documentation",
        description:
          "Product guidance stays attached to the main Wappkit site.",
      },
      {
        title: "Watch the launch state",
        description: tool.availabilityNote,
      },
    ],
    assurances: tool.audience.map((item) => ({
      title: item,
      description: tool.availabilityNote,
    })),
    faq: [
      {
        question: "Is this tool already available?",
        answer: tool.availabilityNote,
      },
      {
        question: "Where do product details live?",
        answer:
          "Wappkit keeps tool details, docs, and support on the same main domain.",
      },
      {
        question: "How will upgrades work later?",
        answer:
          "Future tools can use the same license-based checkout and retrieval pattern.",
      },
      {
        question: "Where should I go next?",
        answer:
          "Use the tool page, docs, or contact page depending on your stage.",
      },
    ],
    workspacePrimaryLabel: "Core workflow",
    workspacePrimaryDescription:
      "A practical entry point for understanding the product before launch.",
    workspaceSecondaryLabel: "Future paid modules",
    workspaceSecondaryDescription:
      "Launch-state placeholder for premium or advanced features later.",
    freeSectionTitle: "Use the product details as the starting point",
    proSectionTitle: "Expand the launch surface over time",
    finalCtaTitle:
      "Track this tool on Wappkit while the launch surface is taking shape.",
    finalCtaDescription: tool.availabilityNote,
  };
}

export default function ToolDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    notFound();
  }

  const marketing = getToolMarketingContent(tool);

  return (
    <div className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.2),transparent_28%),radial-gradient(circle_at_top_right,rgba(249,115,22,0.14),transparent_24%),linear-gradient(to_bottom,#ffffff,#fffbf5_42%,#ffffff)]" />

      <div className="container max-w-6xl py-16 md:py-20">
        {/*
          Same component as the in-hero notice below, shown only on phones.
          Measured on a 390x844 viewport: the badge row, headline and
          description alone fill ~830px, so the in-hero copy lands below the
          fold no matter where it sits inside the card. A phone reader needs
          the alternative before that, and PlatformNotice is the only thing
          that knows an iPhone must get the guide instead of the APK.
        */}
        {tool.slug === "reddit-toolbox" ? (
          <div className="mb-6 md:hidden">
            <PlatformNotice />
          </div>
        ) : null}

        <section className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/90 p-8 shadow-[0_24px_80px_-32px_rgba(15,23,42,0.22)] md:p-10 lg:p-12">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent" />

          <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-orange-200 bg-orange-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
                  {marketing.eyebrow}
                </span>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {tool.status === "live" ? "Live now" : "Coming soon"}
                </span>
                <span className="rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {tool.platform}
                </span>
                {tool.priceLabel ? (
                  <span className="rounded-full bg-foreground px-3 py-1 text-xs font-semibold uppercase tracking-wide text-background">
                    {tool.priceLabel}
                  </span>
                ) : null}
              </div>

              <h1
                className={`mt-6 max-w-3xl font-heading leading-tight text-foreground text-4xl md:text-5xl ${
                  tool.slug === "reddit-toolbox" ? "xl:text-5xl" : "xl:text-6xl"
                }`}
              >
                {marketing.heroTitle}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
                {marketing.heroDescription}
              </p>
              {tool.regularPriceLabel ? (
                <p className="mt-5 text-sm text-muted-foreground">
                  {tool.regularPriceLabel} after the launch offer
                </p>
              ) : tool.priceNote ? (
                <p className="mt-5 text-sm font-medium text-foreground">
                  {tool.priceNote}
                </p>
              ) : null}

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {marketing.trustPoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-border/70 bg-background/80 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 rounded-full bg-orange-100 p-1 text-orange-700">
                        <Check className="size-4" />
                      </span>
                      <p className="text-sm leading-6 text-foreground">
                        {point}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {tool.slug === "reddit-toolbox" ? (
                  <>
                    <TrackedDownloadLink
                      href="/api/desktop/reddit-toolbox/download?source=product-page"
                      toolSlug={tool.slug}
                      rounded="full"
                      size="lg"
                      variant="default"
                      className="shadow-sm"
                    >
                      <Download className="mr-2 size-4" />
                      {tool.downloadLabel}
                    </TrackedDownloadLink>
                    <DesktopOnlyCheckout
                      toolSlug={tool.slug}
                      label={tool.buyLabel}
                      size="lg"
                      variant="outline"
                    />
                  </>
                ) : (
                  <>
                    {tool.checkoutEnabled ? (
                      <DesktopOnlyCheckout
                        toolSlug={tool.slug}
                        label={tool.buyLabel}
                        size="lg"
                        variant="default"
                        className="shadow-sm"
                      />
                    ) : (
                      <Link href={tool.buyHref}>
                        <Button rounded="full" size="lg">
                          {tool.buyLabel}
                        </Button>
                      </Link>
                    )}
                    {tool.slug === "ai-ecom-visual-studio" ? (
                      <TrackedDownloadLink
                        href={tool.downloadHref}
                        toolSlug={tool.slug}
                        size="lg"
                        variant="outline"
                      >
                        <Download className="mr-2 size-4" />
                        {tool.downloadLabel}
                      </TrackedDownloadLink>
                    ) : (
                      <Link href={tool.downloadHref}>
                        <Button rounded="full" size="lg" variant="outline">
                          <Download className="mr-2 size-4" />
                          {tool.downloadLabel}
                        </Button>
                      </Link>
                    )}
                  </>
                )}
                <Link href={tool.docsHref}>
                  <Button rounded="full" size="lg" variant="ghost">
                    <BookOpen className="mr-2 size-4" />
                    Activation Guide
                  </Button>
                </Link>
              </div>

              {tool.slug === "reddit-toolbox" ? (
                <div className="hidden md:block">
                  <PlatformNotice />
                </div>
              ) : null}

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {marketing.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-border/70 bg-background/90 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="mt-3 text-base font-semibold text-foreground">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -right-8 top-6 size-32 rounded-full bg-orange-200/60 blur-3xl" />
              <div className="rounded-[1.8rem] border border-slate-800 bg-slate-950 p-4 text-white shadow-[0_32px_80px_-24px_rgba(15,23,42,0.55)]">
                <div className="flex items-center justify-between border-b border-white/10 px-2 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                      Wappkit Desktop
                    </p>
                    <h2 className="mt-2 font-heading text-2xl text-white">
                      {tool.name}
                    </h2>
                  </div>
                  <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    {tool.status === "live"
                      ? "Ready to activate"
                      : "Launch in progress"}
                  </span>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-[0.78fr_1fr]">
                  <div className="rounded-[1.4rem] bg-white/5 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Workspace
                    </p>
                    <div className="mt-4 space-y-3">
                      <div className="bg-orange-500/12 rounded-2xl p-3">
                        <p className="text-sm font-semibold text-orange-100">
                          {marketing.workspacePrimaryLabel}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-300">
                          {marketing.workspacePrimaryDescription}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-dashed border-white/10 p-3">
                        <p className="text-sm font-semibold text-slate-200">
                          {marketing.workspaceSecondaryLabel}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-400">
                          {marketing.workspaceSecondaryDescription}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {marketing.showcaseItems.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-white">
                              {item.label}
                            </p>
                            <p className="mt-2 text-sm leading-6 text-slate-300">
                              {item.description}
                            </p>
                          </div>
                          <span
                            className={`rounded-full p-2 ${
                              item.locked
                                ? "bg-white/10 text-slate-300"
                                : "bg-emerald-500/10 text-emerald-300"
                            }`}
                          >
                            {item.locked ? (
                              <Lock className="size-4" />
                            ) : (
                              <Sparkles className="size-4" />
                            )}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start gap-3">
                    <span className="bg-orange-500/12 rounded-full p-2 text-orange-200">
                      <KeyRound className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        License activation happens inside the app
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        Customers buy on Wappkit, receive a key, and validate it
                        remotely without needing a separate account center.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {tool.slug === "ai-ecom-visual-studio" ? (
          <section className="mt-10 rounded-[2rem] border bg-card p-6 shadow-[0_24px_80px_-42px_rgba(15,23,42,0.28)] md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Product screenshots
                </p>
                <h2 className="mt-3 font-heading text-3xl text-foreground">
                  A practical desktop workflow for real product photos.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-muted-foreground">
                Current 0.1.7 screenshots show background removal, background
                replacement, batch folder import, and marketplace export options.
              </p>
            </div>

            <div className="mt-6 grid gap-5">
              {[
                {
                  title: "Remove background and preview transparent output",
                  src: "/tools/ai-ecom-visual-studio/01-remove-background-pro-0.1.7.webp",
                },
                {
                  title: "Replace background with product scale and position controls",
                  src: "/tools/ai-ecom-visual-studio/02-background-replace-pro-0.1.7.webp",
                },
                {
                  title: "Batch remove backgrounds from selected files or a folder",
                  src: "/tools/ai-ecom-visual-studio/03-batch-remove-bg-add-folder-pro-0.1.7.webp",
                },
                {
                  title: "Export marketplace and social sizes with cleanup options",
                  src: "/tools/ai-ecom-visual-studio/04-marketplace-export-options-pro-0.1.7.webp",
                },
              ].map((screenshot) => (
                <figure
                  key={screenshot.src}
                  className="overflow-hidden rounded-[1.4rem] border bg-background"
                >
                  <Image
                    src={screenshot.src}
                    alt={`${tool.name}: ${screenshot.title}`}
                    width={1925}
                    height={1050}
                    className="h-auto w-full"
                    loading="lazy"
                    sizes="(min-width: 1024px) 1024px, 100vw"
                  />
                  <figcaption className="border-t bg-muted/40 px-4 py-3 text-sm font-medium text-foreground">
                    {screenshot.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {tool.slug === "commentlens" ? (
          <section className="mt-10 rounded-[2rem] border bg-card p-6 shadow-[0_24px_80px_-42px_rgba(15,23,42,0.28)] md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Product screenshots
                </p>
                <h2 className="mt-3 font-heading text-3xl text-foreground">
                  From a YouTube link to a clean spreadsheet.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-muted-foreground">
                Paste one or more video links, fetch the comments, filter or sort
                the table, then export to CSV or a formatted Excel workbook.
              </p>
            </div>

            <div className="mt-6 grid gap-5">
              {[
                {
                  title: "Paste one or more YouTube links and press Fetch comments",
                  src: "/tools/commentlens/01-empty.png",
                },
                {
                  title: "Results in a sortable table: replies, likes, pinned and creator-hearted flags",
                  src: "/tools/commentlens/02-results.png",
                },
                {
                  title: "Filter and sort the collected comments before exporting",
                  src: "/tools/commentlens/03-filtered.png",
                },
              ].map((screenshot) => (
                <figure
                  key={screenshot.src}
                  className="overflow-hidden rounded-[1.4rem] border bg-background"
                >
                  <Image
                    src={screenshot.src}
                    alt={`${tool.name}: ${screenshot.title}`}
                    width={1920}
                    height={1080}
                    className="h-auto w-full"
                    loading="lazy"
                    sizes="(min-width: 1024px) 1024px, 100vw"
                  />
                  <figcaption className="border-t bg-muted/40 px-4 py-3 text-sm font-medium text-foreground">
                    {screenshot.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {tool.slug === "locallens" ? (
          <section className="mt-10 rounded-[2rem] border bg-card p-6 shadow-[0_24px_80px_-42px_rgba(15,23,42,0.28)] md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Product screenshots
                </p>
                <h2 className="mt-3 font-heading text-3xl text-foreground">
                  From a Google Maps search to a clean lead list.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-muted-foreground">
                Type a business type and a location, collect the public listing
                details, filter or sort the table, then export to CSV or a
                formatted Excel workbook.
              </p>
            </div>

            <div className="mt-6 grid gap-5">
              {[
                {
                  title: "Enter a business type and a location, then press Search",
                  src: "/tools/locallens/01-start.png",
                },
                {
                  title: "100 coffee shops in Austin, TX — phone, website, rating, reviews and address in one table",
                  src: "/tools/locallens/02-results.png",
                },
                {
                  title: "Optional website email lookup: a contact email only when the business publishes one",
                  src: "/tools/locallens/03-emails.png",
                },
              ].map((screenshot) => (
                <figure
                  key={screenshot.src}
                  className="overflow-hidden rounded-[1.4rem] border bg-background"
                >
                  <Image
                    src={screenshot.src}
                    alt={`${tool.name}: ${screenshot.title}`}
                    width={1920}
                    height={1050}
                    className="h-auto w-full"
                    loading="lazy"
                    sizes="(min-width: 1024px) 1024px, 100vw"
                  />
                  <figcaption className="border-t bg-muted/40 px-4 py-3 text-sm font-medium text-foreground">
                    {screenshot.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {tool.slug === "reviewlens" ? (
          <section className="mt-10 rounded-[2rem] border bg-card p-6 shadow-[0_24px_80px_-42px_rgba(15,23,42,0.28)] md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Product screenshots
                </p>
                <h2 className="mt-3 font-heading text-3xl text-foreground">
                  From a Steam store page to a clean review spreadsheet.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-muted-foreground">
                Paste an App ID or the store page URL, fetch the public
                reviews, filter or sort the table, then export to CSV or a
                formatted Excel workbook.
              </p>
            </div>

            <div className="mt-6 grid gap-5">
              {[
                {
                  title: "Paste a Steam App ID or store page URL, pick how many reviews to fetch and press Fetch reviews",
                  src: "/tools/reviewlens/01-start.png",
                },
                {
                  title: "200 Stardew Valley reviews in a sortable table: recommendation, language, hours, helpful votes, comments and full review text",
                  src: "/tools/reviewlens/02-results.png",
                },
                {
                  title: "Filter inside the collected reviews before exporting to CSV or Excel",
                  src: "/tools/reviewlens/03-filter.png",
                },
              ].map((screenshot) => (
                <figure
                  key={screenshot.src}
                  className="overflow-hidden rounded-[1.4rem] border bg-background"
                >
                  <Image
                    src={screenshot.src}
                    alt={`${tool.name}: ${screenshot.title}`}
                    width={1920}
                    height={1050}
                    className="h-auto w-full"
                    loading="lazy"
                    sizes="(min-width: 1024px) 1024px, 100vw"
                  />
                  <figcaption className="border-t bg-muted/40 px-4 py-3 text-sm font-medium text-foreground">
                    {screenshot.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-10 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[1.8rem] border bg-card p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {tool.slug === "reddit-toolbox" ? "Free vs Pro" : "Free to paid flow"}
            </p>
            <h2 className="mt-3 font-heading text-3xl text-foreground">
              {tool.slug === "reddit-toolbox"
                ? "Start with the free collector. Upgrade only if the limits block the work."
                : "Start with a usable free entry. Upgrade only when the software earns it."}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              {tool.slug === "reddit-toolbox"
                ? "The free tier is not a trial. It stays available with daily and row caps; Pro removes those caps and adds analysis, media downloads and keyword alerts."
                : "This structure keeps the tool approachable for new users and makes the paid version feel like a real product upgrade instead of a forced login wall."}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-orange-200 bg-orange-50/70 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-700">
                  Free version
                </p>
                <h3 className="mt-3 font-heading text-2xl text-foreground">
                  {marketing.freeSectionTitle}
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-foreground">
                  {marketing.freeFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="mt-1 size-4 text-orange-700" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {tool.slug === "reviewlens" ? (
                  <div className="mt-6">
                    <Link href={tool.downloadHref}>
                      <Button rounded="full" size="lg" variant="outline">
                        <Download className="mr-2 size-4" />
                        Download the free trial
                      </Button>
                    </Link>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Free Gumroad download: 30 reviews per export, CSV only. No account needed.
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="rounded-3xl border bg-slate-950 p-5 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">
                  Paid version
                </p>
                <h3 className="mt-3 font-heading text-2xl text-white">
                  {marketing.proSectionTitle}
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-200">
                  {marketing.proFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="mt-1 size-4 text-orange-300" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[1.8rem] border bg-card p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Best fit for
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {tool.audience.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border bg-background px-4 py-2 text-sm text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[1.8rem] border bg-card p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Included in this product
              </p>
              <ul className="mt-5 space-y-4">
                {tool.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="rounded-full bg-muted p-2 text-foreground">
                      <ArrowRight className="size-4" />
                    </span>
                    <span className="text-sm leading-6 text-foreground">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-[1.8rem] border bg-card p-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              How it works
            </p>
            <h2 className="mt-3 font-heading text-3xl text-foreground">
              {tool.slug === "reddit-toolbox"
                ? "Three steps from a subreddit search to an exportable post table."
                : tool.slug === "locallens"
                  ? "Three steps from a Google Maps search to an exported lead list."
                  : tool.slug === "reviewlens"
                    ? "Three steps from a Steam store page to an exportable review table."
                    : "A simple purchase and activation loop that feels like real software."}
            </h2>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {marketing.workflow.map((step, index) => {
              const WorkflowIcon =
                tool.slug === "reddit-toolbox" || tool.slug === "locallens" || tool.slug === "reviewlens"
                  ? [Search, SlidersHorizontal, FileDown][index] ?? FileDown
                  : [Download, CreditCard, KeyRound][index] ?? KeyRound;

              return (
                <div
                  key={step.title}
                  className="rounded-3xl border border-border/70 bg-background/80 p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Step 0{index + 1}
                    </span>
                    <span className="rounded-full bg-orange-100 p-2 text-orange-700">
                      <WorkflowIcon className="size-4" />
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-2xl text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="rounded-[1.8rem] border bg-card p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Product assurances
            </p>
            <div className="mt-5 space-y-4">
              {marketing.assurances.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.4rem] border border-border/70 bg-background/80 p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="rounded-full bg-orange-100 p-2 text-orange-700">
                      <ShieldCheck className="size-4" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.8rem] border bg-card p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              FAQ
            </p>
            <div className="mt-5 space-y-4">
              {marketing.faq.map((item) => (
                <div
                  key={item.question}
                  className="rounded-[1.4rem] border border-border/70 bg-background/80 p-5"
                >
                  <h3 className="font-semibold text-foreground">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-[1.8rem] border border-orange-200 bg-[linear-gradient(135deg,rgba(255,247,237,0.95),rgba(255,255,255,0.98))] p-8 md:p-10">
          <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-700">
                Ready to try it
              </p>
              <h2 className="mt-3 max-w-3xl font-heading text-3xl text-foreground md:text-4xl">
                {marketing.finalCtaTitle}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                {marketing.finalCtaDescription}
              </p>
            </div>

            <div className="rounded-3xl border border-orange-200 bg-white/85 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Support paths
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {tool.availabilityNote}
              </p>
              <div className="mt-5 space-y-3">
                <Link href="/license/retrieve" className="block">
                  <div className="flex items-center justify-between rounded-2xl border bg-background px-4 py-3 text-sm font-medium text-foreground transition hover:border-orange-300">
                    <span>Retrieve a lost license</span>
                    <ArrowRight className="size-4" />
                  </div>
                </Link>
                <Link href={tool.docsHref} className="block">
                  <div className="flex items-center justify-between rounded-2xl border bg-background px-4 py-3 text-sm font-medium text-foreground transition hover:border-orange-300">
                    <span>Read checkout and activation docs</span>
                    <ArrowRight className="size-4" />
                  </div>
                </Link>
                {tool.slug === "wappkit-app-setup" ? (
                  <Link href="/tools/wappkit-app-setup/support" className="block">
                    <div className="flex items-center justify-between rounded-2xl border bg-background px-4 py-3 text-sm font-medium text-foreground transition hover:border-orange-300">
                      <span>Open App Setup support page</span>
                      <ArrowRight className="size-4" />
                    </div>
                  </Link>
                ) : null}
                {tool.slug === "ai-ecom-visual-studio" ? (
                  <Link
                    href="/tools/ai-ecom-visual-studio/support"
                    className="block"
                  >
                    <div className="flex items-center justify-between rounded-2xl border bg-background px-4 py-3 text-sm font-medium text-foreground transition hover:border-orange-300">
                      <span>Open Image Studio support</span>
                      <ArrowRight className="size-4" />
                    </div>
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
