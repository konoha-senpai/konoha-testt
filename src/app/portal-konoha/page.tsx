import { redirect } from "next/navigation";
import { SEO_HUB_PATH } from "@/lib/seo";

export default function LegacyPortalRedirect() {
  redirect(SEO_HUB_PATH);
}
