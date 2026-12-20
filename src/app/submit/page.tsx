
"use client";

import { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { IoWarningSharp } from "react-icons/io5";


export default function SubmitPage() {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);
    const [screenshots, setScreenshots] = useState<File[]>([]);
    const [turnstileToken, setTurnstileToken] = useState("");

    function handleScreenshotChange(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        const selected = Array.from(e.target.files || []);
        const tooBig = selected.filter((file) => file.size > 1 * 1024 * 1024);
        const valid = selected.filter((file) => file.size <= 1 * 1024 * 1024);

        if (tooBig.length > 0) {
            setSuccess(false);
            setMessage(
                `${tooBig.map((f) => f.name).join(", ")} exceeds the 1 MB limit and was not added.`
            );
        } else {
            setMessage("");
        }

        setScreenshots((previous) => {
            const remaining = 3 - previous.length;
            return [...previous, ...valid.slice(0, remaining)];
        });

        e.target.value = "";
    }

    function removeScreenshot(index: number) {
        setScreenshots((previous) =>
            previous.filter((_, i) => i !== index)
        );
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setSuccess(false);

        const form = e.currentTarget;
        const formData = new FormData(form);

        if (!turnstileToken) {
            setMessage("Please complete the CAPTCHA.");
            setLoading(false);
            return;
        }

        formData.append("turnstileToken", turnstileToken);

        const config = formData.get("config") as File;

        if (!config || config.size === 0) {
            setMessage("Please select a configuration JSON file.");
            setLoading(false);
            return;
        }
        if (config.size > 1 * 1024 * 1024) {
            setMessage("Your config file exceeds the 1 MB limit.");
            setLoading(false);
            return;
        }

        if (screenshots.length > 3) {
            setMessage("You can upload a maximum of 3 screenshots.");
            setLoading(false);
            return;
        }

        for (const file of screenshots) {
            if (file.size > 1 * 1024 * 1024) {
                setMessage(`${file.name} exceeds the 1 MB limit.`);
                setLoading(false);
                return;
            }
        }


        screenshots.forEach((file) => {
            formData.append("screenshots", file);
        });
        formData.append("tags", JSON.stringify(selectedTags));

        try {
            const response = await fetch("/api/submit", {
                method: "POST",
                body: formData,
            });

            const result: {
                error?: string;
                setup: {
                    slug: string;
                };
            } = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Submission failed.");
            }

            setSuccess(true);
            setMessage(`Your setup "${result.setup.slug}" has been published!`);

            form.reset();
            setScreenshots([]);
            setSelectedTags([]);

        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    const availableTags = [
        "Minimal",
        "Dark",
        "Light",
        "Material You",
        "AMOLED",
        "Custom",
        "Productivity",
        "Retro",
    ];

    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [privacyAccepted, setPrivacyAccepted] = useState(false);

    return (
        <main className="min-h-screen bg-[#ede6d6] p-4 text-[#141414]">
            <div className="border-[#141414] min-h-[90vh] p-2 sm:p-6">

                <a href="/" className="text-[18px] underline">
                    ← Back to gallery
                </a>

                <div className="max-w-4xl border-[2px] p-4 sm:p-8 mx-auto mt-8 sm:mt-16">
                    <p className="text-[16px] sm:text-[18px] text-[#777166] mb-3">
                        COMMUNITY CONTRIBUTION
                    </p>

                    <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                        Share your setup.
                    </h1>

                    <p className="mt-4 text-[#777166]">
                        Made something worth sharing? Submit your Paper Launcher
                        configuration and let others use it.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 sm:mt-12 space-y-7">

                        <div>
                            <label className="block text-[18px] mb-2">
                                Setup name
                            </label>

                            <input
                                type="text"
                                name="title"
                                required
                                maxLength={80}
                                placeholder="e.g. Midnight"
                                className="w-full bg-transparent border-b-2 border-[#141414] py-3 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-[18px] mb-2">
                                Your name
                            </label>

                            <input
                                type="text"
                                name="author"
                                required
                                maxLength={40}
                                placeholder="How should we credit you?"
                                className="w-full bg-transparent border-b-2 border-[#141414] py-3 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-[18px] mb-2">
                                Reddit post URL (optional)
                            </label>

                            <input
                                type="url"
                                name="reddit_url"
                                maxLength={2048}
                                placeholder="https://www.reddit.com/r/..."
                                className="w-full bg-transparent border-b-2 border-[#141414] py-3 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-[18px] mb-2">
                                Description
                            </label>

                            <textarea
                                name="description"
                                rows={4}
                                maxLength={500}
                                placeholder="Tell us a little about your setup..."
                                className="w-full bg-transparent border-2 border-[#141414] p-3 outline-none resize-none"
                            />
                        </div>

                        <div>
                            <label className="block text-[18px] mb-3">
                                Tags
                            </label>

                            <div className="flex flex-wrap gap-2">
                                {availableTags.map((tag) => {
                                    const selected = selectedTags.includes(tag);

                                    return (
                                        <button
                                            key={tag}
                                            type="button"
                                            onClick={() =>
                                                setSelectedTags((previous) =>
                                                    selected
                                                        ? previous.filter((item) => item !== tag)
                                                        : [...previous, tag]
                                                )
                                            }
                                            className={`border border-[#141414] px-3 sm:px-4 py-2 text-[16px] sm:text-[18px] transition-colors ${selected
                                                ? "bg-[#141414] text-[#ede6d6]"
                                                : "bg-transparent text-[#141414] hover:bg-[#d9d1c0]"
                                                }`}
                                        >
                                            {selected ? "✓ " : "+ "}{tag}
                                        </button>
                                    );
                                })}
                            </div>

                            <p className="text-[16px] text-[#777166] mt-2">
                                Select tags that describe your setup.
                            </p>
                        </div>

                        <div className="border-2 border-[#d2302a] p-4 sm:p-5 bg-[#d2302a]/5 flex flex-col gap-3">
                            <span className="flex items-start sm:items-center gap-3 text-[#d2302a] text-lg sm:text-xl font-bold">
                                <IoWarningSharp size={25} className="shrink-0" />
                                Privacy warning — read before uploading
                            </span>

                            <p className="text-[#141414] text-[16px] sm:text-[20px] leading-relaxed">
                                Paper Launcher backup files may contain the contents of your Note page, which could include private or sensitive information.
                            </p>

                            <ul className="list-disc pl-5 flex flex-col gap-2 text-[#141414] text-[16px] sm:text-[18px] leading-relaxed">
                                <li>Delete your notes before exporting your backup.</li>
                                <li>Never upload passwords, recovery phrases, private codes, or personal information.</li>
                                <li>Double-check your JSON file before submitting.</li>
                            </ul>

                            <p className="text-[#141414] font-semibold text-[16px] sm:text-[18px] leading-relaxed">
                                Only upload a backup file that you're comfortable sharing publicly.
                            </p>

                            <label className="flex items-start gap-3 text-[16px] sm:text-[18px] text-[#141414] cursor-pointer mt-3">
                                <input
                                    type="checkbox"
                                    checked={privacyAccepted}
                                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                                    className="mt-1 shrink-0 accent-[#d2302a]"
                                />
                                <span>
                                    I've checked my backup file and confirm it doesn't contain
                                    private or sensitive information. I understand that uploaded
                                    setups are publicly accessible.
                                </span>
                            </label>
                        </div>

                        <div>
                            <label className="block text-[18px] mb-2">
                                Paper Launcher config (.json)
                            </label>

                            <input
                                type="file"
                                name="config"
                                accept=".json,application/json"
                                required
                                className="block w-full border-[2px] p-2 text-[16px] sm:text-[18px]"
                            />

                            <p className="text-[16px] text-[#777166] mt-2">
                                Maximum file size: 2 MB.
                            </p>
                        </div>

                        <div>
                            <div className="flex flex-wrap justify-between items-center gap-x-4 mb-2">
                                <label className="block text-[18px]">
                                    Screenshots
                                </label>

                                <span className="text-[16px] sm:text-[18px] text-[#777166]">
                                    {screenshots.length}/3 selected
                                </span>
                            </div>

                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                multiple
                                onChange={handleScreenshotChange}
                                disabled={screenshots.length >= 3}
                                className="block border-[2px] p-2 w-full text-[16px] sm:text-[18px] disabled:opacity-50"
                            />

                            <p className="text-[16px] sm:text-[18px] text-[#777166] mt-2">
                                Add up to 3 screenshots. Maximum 3 MB each.
                                You can select more images after your first selection.
                            </p>

                            {screenshots.length > 0 && (
                                <div className="mt-4 space-y-2">
                                    {screenshots.map((file, index) => (
                                        <div
                                            key={`${file.name}-${index}`}
                                            className="flex justify-between items-center border border-[#141414] p-3"
                                        >
                                            <div className="min-w-0">
                                                <p className="text-[16px] sm:text-[18px] truncate">
                                                    {index + 1}. {file.name}
                                                </p>
                                                <p className="text-[16px] text-[#777166]">
                                                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => removeScreenshot(index)}
                                                className="underline text-[16px] sm:text-[18px] ml-4 shrink-0"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {message && (
                            <div
                                aria-live="polite"
                                className={`border-2 p-4 text-[16px] sm:text-[18px] break-words ${success
                                    ? "border-green-700 text-green-800"
                                    : "border-red-700 text-red-800"
                                    }`}
                            >
                                {message}
                            </div>
                        )}

                        <div className="max-w-full overflow-x-auto">
                            <Turnstile
                                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                                onSuccess={(token) => setTurnstileToken(token)}
                                onExpire={() => setTurnstileToken("")}
                                onError={() => setTurnstileToken("")}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !turnstileToken || !privacyAccepted}
                            className="border-2 border-[#141414] w-full px-6 py-3 hover:bg-[#141414] hover:text-[#ede6d6] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Publishing..." : "Submit setup ↗"}
                        </button>

                    </form>
                </div>
            </div>
        </main>
    );
}
