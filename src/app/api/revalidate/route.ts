import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

export async function POST(request: NextRequest) {
  const secret = process.env.CMS_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: "Revalidation webhook secret not configured" },
      { status: 503 },
    );
  }

  try {
    const { isValidSignature, body } = await parseBody<{
      _type?: string;
      slug?: { current?: string };
    }>(request, secret);

    if (!isValidSignature || !body?._type) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const paths = new Set<string>(["/"]);

    switch (body._type) {
      case "project":
        paths.add("/projects");
        if (body.slug?.current) paths.add(`/projects/${body.slug.current}`);
        break;
      case "insightArticle":
        paths.add("/insights");
        if (body.slug?.current) paths.add(`/insights/${body.slug.current}`);
        break;
      case "cityPage":
        if (body.slug?.current) paths.add(`/locations/${body.slug.current}`);
        break;
      case "testimonial":
      case "siteSettings":
        paths.add("/");
        paths.add("/about");
        paths.add("/contact");
        break;
      case "teamMember":
        paths.add("/about");
        break;
      default:
        break;
    }

    for (const p of paths) {
      revalidatePath(p);
    }

    return NextResponse.json({ ok: true, revalidated: [...paths] });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
}
