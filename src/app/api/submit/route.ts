
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

const MAX_CONFIG_SIZE = 2 * 1024 * 1024;
const MAX_IMAGE_SIZE = 3 * 1024 * 1024;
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

export async function POST(request: NextRequest) {
    const uploadedPaths: string[] = [];

    try {
        const formData = await request.formData();

        const title = formData.get("title");
        const author = formData.get("author");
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
                { error: "Invalid JSON file or file exceeds 2 MB." },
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
                    { error: "Screenshots must be PNG, JPEG or WebP files under 3 MB each." },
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
