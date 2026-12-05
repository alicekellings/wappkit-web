import { NextRequest, NextResponse } from "next/server";

import { recordToolDownload } from "@/lib/funnel";
import { absoluteUrl } from "@/lib/utils";

const APK_PATH = "/downloads/reddit-reader/Wappkit-Reddit-Reader-0.2.apk";

export async function GET(request: NextRequest) {
  const source = request.nextUrl.searchParams.get("source") ?? "direct";

  await recordToolDownload("reddit-reader-android", source);

  // request.url is the internal origin (http://localhost:3100) behind nginx.
  // Redirect to the public site instead, where Pages serves the actual APK.
  return NextResponse.redirect(absoluteUrl(APK_PATH), {
    status: 302,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
