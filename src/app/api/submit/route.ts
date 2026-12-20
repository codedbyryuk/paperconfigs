
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { z } from "zod";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(3, "60 s"),
    prefix: "submit",
});

const MAX_CONFIG_SIZE = 1 * 1024 * 1024;
const MAX_IMAGE_SIZE = 1 * 1024 * 1024;
const MAX_SCREENSHOTS = 3;

const allowedImageTypes = [
    "image/png",
    "image/jpeg",
    "image/webp",
];

function createSlug(title: string) {
    const base = title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 50);

    return `${base || "setup"}-${crypto.randomUUID().slice(0, 8)}`;
}

const redditUrlSchema = z.string().url().refine((value: string) => {
    const url = new URL(value);

    return (
        url.protocol === "https:" &&
        (url.hostname === "reddit.com" ||
            url.hostname === "www.reddit.com")
    );
}, {
    message: "Please enter a valid Reddit post URL."
});

export async function POST(request: Request) {
    const uploadedPaths: string[] = [];

    try {

        // const { env } = getCloudflareContext();

        const ip =
            request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";

        const { success: allowed } = await ratelimit.limit(ip);

        if (!allowed) {
            return NextResponse.json(
                { error: "Too many submissions. Please wait a minute and try again." },
                { status: 429 }
            );
        }
        const formData = await request.formData();
        const turnstileToken = formData.get("turnstileToken")?.toString();

        if (!turnstileToken) {
            return NextResponse.json(
                { error: "CAPTCHA verification required." },
                { status: 400 }
            );
        }

        const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;

        if (!turnstileSecret) {
            console.error("Missing TURNSTILE_SECRET_KEY");
            return NextResponse.json(
                { error: "Server CAPTCHA configuration error." },
                { status: 500 }
            );
        }

        try {
            const verificationResponse = await fetch(
                "https://challenges.cloudflare.com/turnstile/v0/siteverify",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: new URLSearchParams({
                        secret: turnstileSecret,
                        response: turnstileToken,
                    }),
                    signal: AbortSignal.timeout(10000),
                }
            );

            if (!verificationResponse.ok) {
                throw new Error("Turnstile verification request failed.");
            }

            const verification = await verificationResponse.json() as {
                success: boolean;
            };

            if (!verification.success) {
                return NextResponse.json(
                    { error: "CAPTCHA verification failed. Please try again." },
                    { status: 403 }
                );
            }
        } catch (error) {
            console.error("Turnstile error:", error);

            return NextResponse.json(
                { error: "CAPTCHA verification unavailable. Please try again." },
                { status: 502 }
            );
        }

        const title = formData.get("title");
        const author = formData.get("author");
        const rawRedditUrl = formData.get("reddit_url");
        const redditUrl = rawRedditUrl?.toString().trim() || "";
        let validatedRedditUrl: string | null = null;

        if (redditUrl) {
            const result = redditUrlSchema.safeParse(redditUrl);

            if (!result.success) {
                return NextResponse.json(
                    { error: "Invalid Reddit URL." },
                    { status: 400 }
                );
            }

            validatedRedditUrl = result.data;
        }
        const description = formData.get("description");
        const config = formData.get("config");
        const screenshots = formData.getAll("screenshots");

        const rawTags = formData.get("tags");

        let tags: string[] = [];

        try {
            tags = rawTags ? JSON.parse(rawTags as string) : [];
        } catch {
            return NextResponse.json(
                { error: "Invalid tags." },
                { status: 400 }
            );
        }

        const allowedTags = [
            "Minimal",
            "Dark",
            "Light",
            "Material You",
            "AMOLED",
            "Custom",
            "Productivity",
            "Retro",
        ];

        if (
            !Array.isArray(tags) ||
            tags.length > 8 ||
            tags.some((tag) => typeof tag !== "string" || !allowedTags.includes(tag)) ||
            new Set(tags).size !== tags.length
        ) {
            return NextResponse.json(
                { error: "Invalid tags selected." },
                { status: 400 }
            );
        }


        if (
            typeof title !== "string" ||
            typeof author !== "string" ||
            typeof description !== "string"
        ) {
            return NextResponse.json(
                { error: "Missing required information." },
                { status: 400 }
            );
        }

        const cleanTitle = title.trim();
        const cleanAuthor = author.trim();
        const cleanDescription = description.trim();

        if (!cleanTitle || cleanTitle.length > 80) {
            return NextResponse.json(
                { error: "Title must be between 1 and 80 characters." },
                { status: 400 }
            );
        }

        if (!cleanAuthor || cleanAuthor.length > 40) {
            return NextResponse.json(
                { error: "Author must be between 1 and 40 characters." },
                { status: 400 }
            );
        }

        if (cleanDescription.length > 500) {
            return NextResponse.json(
                { error: "Description cannot exceed 500 characters." },
                { status: 400 }
            );
        }


        if (!(config instanceof File) || config.size === 0) {
            return NextResponse.json(
                { error: "Please upload a configuration JSON file." },
                { status: 400 }
            );
        }

        if (
            config.size > MAX_CONFIG_SIZE ||
            !config.name.toLowerCase().endsWith(".json")
        ) {
            return NextResponse.json(
                { error: "Invalid JSON file or file exceeds 1 MB." },
                { status: 400 }
            );
        }

        let parsedConfig: unknown;

        try {
            parsedConfig = JSON.parse(await config.text());
        } catch {
            return NextResponse.json(
                { error: "The configuration file contains invalid JSON." },
                { status: 400 }
            );
        }

        if (
            !parsedConfig ||
            typeof parsedConfig !== "object" ||
            Array.isArray(parsedConfig)
        ) {
            return NextResponse.json(
                { error: "The configuration must contain a JSON object." },
                { status: 400 }
            );
        }


        if (screenshots.length > MAX_SCREENSHOTS) {
            return NextResponse.json(
                { error: "You can upload a maximum of 3 screenshots." },
                { status: 400 }
            );
        }

        for (const screenshot of screenshots) {
            if (
                !(screenshot instanceof File) ||
                !allowedImageTypes.includes(screenshot.type) ||
                screenshot.size === 0 ||
                screenshot.size > MAX_IMAGE_SIZE
            ) {
                return NextResponse.json(
                    { error: "Screenshots must be PNG, JPEG or WebP files under 1 MB each." },
                    { status: 400 }
                );
            }
        }


        const slug = createSlug(cleanTitle);
        const folder = crypto.randomUUID();

        // configuration
        const configPath = `${folder}/config.json`;

        const { error: configError } = await supabaseAdmin.storage
            .from("setups")
            .upload(configPath, config, {
                contentType: "application/json",
                upsert: false,
            });

        if (configError) throw configError;

        uploadedPaths.push(configPath);

        // screenshots
        const previewPaths: string[] = [];

        for (let i = 0; i < screenshots.length; i++) {
            const screenshot = screenshots[i] as File;

            const extension = screenshot.type === "image/jpeg"
                ? "jpg"
                : screenshot.type.split("/")[1];

            const path = `${folder}/preview-${i + 1}.${extension}`;

            const { error } = await supabaseAdmin.storage
                .from("setups")
                .upload(path, screenshot, {
                    contentType: screenshot.type,
                    upsert: false,
                });

            if (error) throw error;

            uploadedPaths.push(path);
            previewPaths.push(path);
        }


        const { data, error: databaseError } = await supabaseAdmin
            .from("setups")
            .insert({
                slug,
                title: cleanTitle,
                author: cleanAuthor,
                description: cleanDescription,
                tags,
                config_path: configPath,
                preview_paths: previewPaths,
                reddit_url: validatedRedditUrl,
            })
            .select("id, slug")
            .single();

        if (databaseError) throw databaseError;

        return NextResponse.json({
            success: true,
            setup: data,
        });

    } catch (error) {

        if (uploadedPaths.length > 0) {
            await supabaseAdmin.storage
                .from("setups")
                .remove(uploadedPaths);
        }

        console.error("Submission error:", error);

        return NextResponse.json(
            { error: "Something went wrong while submitting your setup." },
            { status: 500 }
        );
    }
}
