"use client"
import { useState } from "react";
import Link from "next/link";
import { FaGithub, FaSearch } from "react-icons/fa";
import { useSearch } from "@/context/searchContext";
import { ExternalLink, Menu, X } from "lucide-react";

export default function Navbar() {
  const { searchQuery, setSearchQuery } = useSearch();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  const linkBase =
    "px-6 flex items-center gap-2 hover:bg-[#141414] hover:text-[#ede6d6] border-[#141414]";

  return (
    <nav className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between w-full min-h-[50px] text-[#141414] border-2 border-[#141414]">
      {/* Top row: brand + hamburger (mobile) */}
      <div className="flex items-stretch justify-between">
        <Link
          href="/"
          onClick={close}
          className="font-poppins px-5 font-bold text-[22px] flex items-center min-h-[46px]"
        >
          PaperConfigs
        </Link>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav-menu"
          className="lg:hidden px-5 flex items-center border-l-2 border-[#141414] hover:bg-[#141414] hover:text-[#ede6d6]"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Links: stacked on mobile, inline on desktop */}
      <div
        id="nav-menu"
        className={`${open ? "flex" : "hidden"} lg:flex flex-col lg:flex-row lg:items-stretch`}
      >
        <Link
          href="https://github.com/codedbyryuk/paperconfigs"
          target="_blank"
          onClick={close}
          className={`${linkBase} py-3 lg:py-0 justify-start lg:justify-center border-t-2 lg:border-t-0 lg:border-l-2`}
        >
          <FaGithub size={24} />
          <span className="lg:hidden">GitHub</span>
        </Link>

        <Link
          href="/submit"
          onClick={close}
          className={`${linkBase} py-3 lg:py-0 border-t-2 lg:border-t-0 lg:border-l-2`}
        >
          Submit
        </Link>

        <Link
          href="https://www.reddit.com/r/PaperLauncher/"
          onClick={close}
          className={`${linkBase} py-3 lg:py-0 border-t-2 lg:border-t-0 lg:border-l-2`}
        >
          Reddit <ExternalLink size={18} />
        </Link>

        <Link
          href="https://play.google.com/store/apps/details?id=com.paperlauncher&hl=en_US&pli=1"
          onClick={close}
          className={`${linkBase} py-3 lg:py-0 border-t-2 lg:border-t-0 lg:border-l-2`}
        >
          Paper Launcher <ExternalLink size={18} />
        </Link>

        <div className="px-5 py-3 lg:py-0 flex items-center gap-2 border-t-2 lg:border-t-0 lg:border-l-2 border-[#141414]">
          <input
            type="search"
            placeholder="Search setups..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full lg:w-48 bg-transparent outline-none text-[#141414] placeholder:text-[#777166]"
          />
          {searchQuery === "" && <FaSearch className="shrink-0" />}
        </div>
      </div>
    </nav>
  );
}