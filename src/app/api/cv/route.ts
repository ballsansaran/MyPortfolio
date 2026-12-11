import { renderToBuffer } from "@react-pdf/renderer";
import { CvDocument } from "@/components/cv/CvDocument";
import { CV_FILENAME } from "@/components/cv/content";
import { getSiteTheme } from "@/themes";

export const runtime = "nodejs";
export const dynamic = "force-static";

export async function GET() {
  const buffer = await renderToBuffer(CvDocument({ theme: getSiteTheme() }));
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${CV_FILENAME}"`,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
