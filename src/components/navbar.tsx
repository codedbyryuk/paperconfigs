"use client"
import Link from "next/link";
import { FaGithub,FaSearch } from "react-icons/fa";
import { useSearch } from "@/context/searchContext";

export default function Navbar() {
  const { searchQuery, setSearchQuery } = useSearch();
  return (
    <nav className="flex items-stretch justify-between w-full min-h-[50px] text-[#141414] border-2 border-[#141414]">

      <Link
        href="/"
        className="font-semibold px-5 flex items-center"
      >
        PaperConfigs
      </Link>

      <div className="flex items-stretch">
        <Link
          href="https://github.com/codedbyryuk/paperconfigs"
          target="_blank"
          className="px-6 flex items-center justify-center  hover:bg-[#141414] hover:text-[#ede6d6] border-l-2 border-[#141414]"
        >
          <FaGithub size={24} />
        </Link>

        {/* <Link
          href="/sponsor"
          className="px-6 flex items-center border-l-2 border-[#141414]"
        >
          Sponsor
        </Link> */}

        <Link
          href="/submit"
          className="px-6 flex items-center border-l-2 hover:bg-[#141414] hover:text-[#ede6d6] border-[#141414]"
        >
          Submit
        </Link>

        <div className="px-5 flex items-center border-l-2 border-[#141414]">
          
          <input
            type="search"
            placeholder="Search setups..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-48 bg-transparent outline-none text-[#141414] placeholder:text-[#777166]"
          />
          {searchQuery ==="" &&(
            <FaSearch/>
          )}
          
        </div>
      </div>

    </nav>
  );
}
