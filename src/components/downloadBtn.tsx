"use client";

import { useState } from "react";

export default function DownloadButton({ slug }: { slug: string }) {
    const [downloading, setDownloading] = useState(false);

    async function handleDownload() {
        if (downloading) return;

        setDownloading(true);

        try {
            const response = await fetch(
                `/api/download/${encodeURIComponent(slug)}`
            );

            if (!response.ok) {
                throw new Error("Download failed.");
            }

            const blob = await response.blob();
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `${slug}.json`;
            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 60000);
        } catch (error) {
            console.error("Download error:", error);
            alert("Could not download configuration. Please try again.");
        } finally {
            setDownloading(false);
        }
    }

    return (
        <button
            onClick={handleDownload}
            disabled={downloading}
            className="bg-[#141414] text-[#ede6d6] p-4 text-center hover:bg-[#333] active:bg-[#ede6d6] active:text-[#141414] active:border-2 active:border-[#141414] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {downloading ? "Preparing download..." : "Download configuration ↓"}
        </button>
    );
}