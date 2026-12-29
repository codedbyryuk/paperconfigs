
import type { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";

const SITE_URL = "https://paperconfigs.vercel.app";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const { data: setups, error } = await supabase
        .from("setups")
        .select("slug, created_at")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Sitemap generation failed:", error);
        return [{ url: SITE_URL }];
    }

    return [
        {
            url: SITE_URL,
            lastModified: setups?.[0]?.created_at
                ? new Date(setups[0].created_at)
                : undefined,
            changeFrequency: "daily",
            priority: 1,
        },
        ...(setups ?? []).map((setup) => ({
            url: `${SITE_URL}/setup/${encodeURIComponent(setup.slug)}`,
            lastModified: setup.created_at
                ? new Date(setup.created_at)
                : undefined,
            changeFrequency: "weekly" as const,
            priority: 0.7,
        })),
    ];
}
