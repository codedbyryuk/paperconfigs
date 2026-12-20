import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Footer() {
return (
<footer className="w-full border-t-2 border-[#141414] mt-16 py-6 text-[#141414] flex flex-col sm:flex-row justify-between items-center gap-4 text-[16px]">
<span className="font-semibold tracking-wider">
PAPERCONFIGS © 2026
</span>

        <p className="flex items-center text-[16px] gap-2 text-[#777166]">
            Made with care by
            <a
                href="https://github.com/codedbyryuk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#141414] font-medium hover:underline underline-offset-4 flex items-center gap-1.5 transition-opacity"
            >
                Fahim Akhtar · Github <ExternalLink size={14}/> 
                
            </a>
        </p>
    </footer>
);

}