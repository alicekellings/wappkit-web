import { notFound } from "next/navigation";

import { CarnetPage } from "@/components/tools/carnet-page";
import { getCarnetCopy } from "@/lib/carnet-copy";
import { getPhotoSpec } from "@/lib/photo-specs";
import { constructMetadata } from "@/lib/utils";

const SLUG = "tamano-foto-carnet";
const copy = getCarnetCopy(SLUG);
const spec = getPhotoSpec("es-dni");

export const metadata = copy
  ? constructMetadata({
      title: copy.metaTitle,
      description: copy.metaDescription,
      canonical: `/es/${SLUG}`,
      // Spanish-only page: no `en` alternate, since no English equivalent exists yet.
      languages: { es: `/es/${SLUG}`, "x-default": `/es/${SLUG}` },
    })
  : undefined;

export default function Page() {
  if (!copy || !spec) notFound();
  return <CarnetPage spec={spec} copy={copy} />;
}
