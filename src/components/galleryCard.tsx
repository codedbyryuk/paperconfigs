import Link from "next/link";
import { FaRedditAlien } from "react-icons/fa";

interface Setup {
    id: string;
    title: string;
    author: string;
     reddit_url:string | null;
    image: string;
   
    downloads: number;
    tags: string[];
}

interface GalleryCardProps {
    setup: Setup;
}

export default function GalleryCard({ setup }: GalleryCardProps) {
    return (
        <article className="group">
            <Link href={`/setup/${setup.id}`}>
                <div className="relative w-full overflow-hidden border-2 border-[#141414] bg-[#d9d1c0]">
                    {setup.image ? (
                        <img
                            src={setup.image}
                            alt={`${setup.title} Paper Launcher setup`}
                            className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                    ) : (
                        <div className="aspect-[4/5] flex items-center justify-center text-[#777166]">
                            No preview available
                        </div>
                    )}
                </div>

                <div className="flex justify-between items-start mt-3">
                    <div>
                        <h3 className="text-lg font-medium text-[#141414]">
                            {setup.title}
                        </h3>

                        <p className="text-[18px] text-[#777166]">
                            by {setup.author}
                        </p>
                    </div>
                </div>
            </Link>

            <div className="flex justify-between items-center mt-2">
                <div className="flex gap-2 flex-wrap">
                    {setup.tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-[16px] border border-[#141414] px-2 py-1 text-[#141414]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    {setup.reddit_url && (
                        <a
                            href={setup.reddit_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View Reddit post"
                            className="hover:opacity-70 transition-opacity"
                        >
                            <FaRedditAlien size={30} color="#141414" />
                        </a>
                    )}

                    <span className="text-[16px] text-[#777166]">
                        ↓ {setup.downloads}
                    </span>
                </div>
            </div>
        </article>
    );
}