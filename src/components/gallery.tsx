import { connection } from "next/server";
import { supabase } from "@/lib/supabase";
import GalleryCard from "@/components/galleryCard";

export default async function Gallery() {
    await connection();

    const { data: setups, error } = await supabase
        .from("setups")
        .select("id, slug, title, author, tags, downloads, preview_paths")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Gallery fetch error:", error);

        return (
            <section className="w-full">
                <h2 className="text-2xl font-semibold text-[#141414]">
                    Community setups
                </h2>
                <p className="mt-4 text-[#777166]">
                    Couldn't load setups. Please try again later.
                </p>
            </section>
        );
    }

    const formattedSetups = setups.map((setup) => {
        const imagePath = setup.preview_paths?.[0];

        const image = imagePath
            ? supabase.storage.from("setups").getPublicUrl(imagePath).data.publicUrl
            : "";

        return {
            id: setup.slug,
            title: setup.title,
            author: setup.author,
            image,
            downloads: setup.downloads,
            tags: setup.tags ?? [],
        };
    });

    return (
        <section className="w-full">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-[#141414]">
                    Community setups
                </h2>

                <span className="text-sm text-[#777166]">
                    {formattedSetups.length} setups
                </span>
            </div>

            {formattedSetups.length === 0 ? (
                <p className="text-[#777166]">
                    No setups have been published yet. Be the first to share one!
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {formattedSetups.map((setup) => (
                        <GalleryCard key={setup.id} setup={setup} />
                    ))}
                </div>
            )}
        </section>
    );
}