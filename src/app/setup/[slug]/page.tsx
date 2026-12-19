import { Suspense } from "react";
import { connection } from "next/server";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FaRedditAlien } from "react-icons/fa";

interface Props {
    params: Promise<{ slug: string }>;
}

async function getSetup(slug: string) {
    const { data, error } = await supabase
        .from("setups")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

    if (error) {
        console.error("Setup fetch error:", error);
        return null;
    }

    return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    await connection();

    const { slug } = await params;
    const setup = await getSetup(slug);

    if (!setup) return {};

    const imagePath = setup.preview_paths?.[0];

    const image = imagePath
        ? supabase.storage.from("setups").getPublicUrl(imagePath).data.publicUrl
        : undefined;

    return {
        title: setup.title,
        description: setup.description || "A community Paper Launcher setup.",
        openGraph: {
            title: `${setup.title} | Paper Launcher Dots`,
            description: setup.description || "A community Paper Launcher setup.",
            images: image ? [image] : [],
        },
    };
}

async function SetupContent({ params }: Props) {
    await connection();

    const { slug } = await params;
    const setup = await getSetup(slug);

    if (!setup) notFound();

    const previewImages = (setup.preview_paths ?? []).map((path: string) =>
        supabase.storage.from("setups").getPublicUrl(path).data.publicUrl
    );



    return (
        <main className="min-h-screen bg-[#ede6d6] p-4 text-[#141414]">
            <Link href="/" className="text-sm underline">
                ← Back to gallery
            </Link>

            <section className="mt-8 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8">

                <div className="flex flex-col gap-2">
                    {previewImages.length > 0 ? (
                        previewImages.map((image: string, index: number) => (
                            <img
                                key={image}
                                src={image}
                                alt={`${setup.title} screenshot ${index + 1}`}
                                className="w-full h-[800px]  object-contain"
                            />
                        ))
                    ) : (
                        <div className="h-[400px] flex items-center justify-center bg-[#d9d1c0] border-2 border-[#141414]">
                            No preview available
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-6">
                    <div>
                        <p className="text-sm text-[#777166]">
                            PAPER LAUNCHER SETUP
                        </p>

                        <h1 className="text-4xl font-semibold mt-2">
                            {setup.title}
                        </h1>

                        <p className="mt-2 text-[#777166]">
                            by {setup.author}
                        </p>
                    </div>

                    <p className="leading-relaxed">
                        {setup.description || "No description provided."}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {(setup.tags ?? []).map((tag: string) => (
                            <span
                                key={tag}
                                className="border border-[#141414] px-3 py-1 text-sm"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="border-t-2 border-[#141414] pt-4">
                        <p className="text-sm text-[#777166]">
                            DOWNLOADS
                        </p>

                        <p className="text-2xl font-semibold">
                            {setup.downloads}
                        </p>
                    </div>
                    {setup.reddit_url && (
                        <a
                            href={setup.reddit_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View Reddit post"
                            className="hover:opacity-70 transition-opacity"
                        >
                            <FaRedditAlien size={24} />
                        </a>
                    )}

                    <a
                        href={`/api/download/${setup.slug}`}
                        className="bg-[#141414] text-[#ede6d6] p-4 text-center hover:bg-[#333] transition"
                    >
                        Download configuration ↓
                    </a>
                </div>
            </section>
        </main>
    );
}
export default function SetupPage({ params }: Props) {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-[#ede6d6] p-8 text-[#777166]">
                    Loading setup...
                </main>
            }
        >
            <SetupContent params={params} />
        </Suspense>
    );
}