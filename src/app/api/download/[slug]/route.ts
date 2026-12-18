import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { supabase } from "@/lib/supabase";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function GET(
    request: Request,
    { params }: Props
) {
    const { slug } = await params;

    const { data: setup, error } = await supabase
        .from("setups")
        .select("id, config_path")
        .eq("slug", slug)
        .maybeSingle();

    if (error || !setup) {
        return NextResponse.json(
            { error: "Setup not found." },
            { status: 404 }
        );
    }

    const { error: updateError } = await supabaseAdmin
        .from("setups")
        .update({ downloads: (await getDownloadCount(setup.id)) + 1 })
        .eq("id", setup.id);

    if (updateError) {
        console.error("Download count error:", updateError);

        return NextResponse.json(
            { error: "Could not process download." },
            { status: 500 }
        );
    }

    const downloadUrl = supabase.storage
        .from("setups")
        .getPublicUrl(setup.config_path, { download: true })
        .data.publicUrl;

    return NextResponse.redirect(downloadUrl);
}

async function getDownloadCount(id: string) {
    const { data } = await supabase
        .from("setups")
        .select("downloads")
        .eq("id", id)
        .single();

    return data?.downloads ?? 0;
}