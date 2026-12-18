import { Suspense } from "react";
import Gallery from "@/components/gallery";

export default function HomePage() {
    return (
        <section className="w-full min-h-[80vh] p-5 border-2 border-[#141414]">
            <Suspense
                fallback={
                    <p className="text-[#777166]">
                        Loading community setups...
                    </p>
                }
            >
                <Gallery />
            </Suspense>
        </section>
    );
}