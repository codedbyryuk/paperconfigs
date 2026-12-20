"use client"

import { useState } from "react";
import GalleryCard from "./galleryCard";
import { useSearch } from "@/context/searchContext";



interface Setup {
    id: string;
    created_at: string;
    title: string;
    author: string;
    reddit_url: string | null;
    image: string;
    downloads: number;

    tags: string[];
}



export default function GalleryFilters({ setups }: { setups: Setup[] }) {

    const [activeTag, setActiveTag] = useState("All");
    const [sortBy, setSortBy] = useState("newest");
    const { searchQuery } = useSearch();

    const availableTags = [
        "All",
        "Minimal",
        "Dark",
        "Light",
        "Material You",
        "AMOLED",
        "Custom",
        "Productivity",
        "Retro",
    ]
    const filteredSetups = setups.filter(setup => {
        const matchTag = activeTag === "All" || setup.tags.includes(activeTag)
        const query = searchQuery.toLowerCase().trim();
        const matchSearches =
            setup.title.toLowerCase().includes(query) ||
            setup.author.toLowerCase().includes(query) ||
            setup.tags.some((tag) => tag.toLowerCase().includes(query));

        return matchTag && matchSearches;
    });
    const sortedSetups = [...filteredSetups].sort((a, b) => {
        if (sortBy === "newest") {
            return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        }
        if (sortBy === "oldest") {
            return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        }
        return b.downloads - a.downloads
    })

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between flex-wrap gap-3">

                <div className="flex flex-wrap gap-3">
                    {availableTags.map((tag) => (
                        <button key={tag}
                            onClick={() => setActiveTag(tag)}
                            className={activeTag === tag
                                ? "border-[2px] border-[#141414] text-[16px] p-2 bg-[#141414] text-[#ede6d6]"
                                : "border-[2px] border-[#141414] text-[16px] p-2 bg-transparent text-[#141414] hover:bg-[#d9d1c0]"
                            }
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                <div className="flex flex-wrap gap-3">
                    <button
                        onClick={() => setSortBy("newest")}
                        className={
                            sortBy === "newest"
                                ? "border-[2px] border-[#141414] text-[16px] p-2 bg-[#141414] text-[#ede6d6]"
                                : "border-[2px] border-[#141414] text-[16px] p-2 bg-transparent text-[#141414] hover:bg-[#d9d1c0]"
                        }
                    >
                        Newest
                    </button>

                    <button
                        onClick={() => setSortBy("oldest")}
                        className={
                            sortBy === "oldest"
                                ? "border-[2px] border-[#141414] text-[16px] p-2 bg-[#141414] text-[#ede6d6]"
                                : "border-[2px] border-[#141414] text-[16px] p-2 bg-transparent text-[#141414] hover:bg-[#d9d1c0]"
                        }
                    >
                        Oldest
                    </button>

                    <button
                        onClick={() => setSortBy("downloads")}
                        className={
                            sortBy === "downloads"
                                ? "border-[2px] border-[#141414] text-[16px] p-2 bg-[#141414] text-[#ede6d6]"
                                : "border-[2px] border-[#141414] text-[16px] p-2 bg-transparent text-[#141414] hover:bg-[#d9d1c0]"
                        }
                    >
                        Most downloaded
                    </button>
                </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedSetups.map((setup) => (
                    <GalleryCard key={setup.id} setup={setup} />
                ))}
            </div>
        </div>
    )
}

