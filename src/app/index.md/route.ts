import { SITE_URL } from "@/lib/content";
import { profileMarkdown, textResponse } from "@/lib/markdown";

export const dynamic = "force-static";

export function GET() {
  return textResponse(profileMarkdown(), "markdown", `${SITE_URL}/`);
}
