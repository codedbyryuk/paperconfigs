
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

export default function Navbar() {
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
          className="px-6 flex items-center justify-center border-l-2 border-[#141414]"
        >
          <FaGithub size={24} />
        </Link>

        <Link
          href="/sponsor"
          className="px-6 flex items-center border-l-2 border-[#141414]"
        >
          Sponsor
        </Link>

        <Link
          href="/submit"
          className="px-6 flex items-center border-l-2 border-[#141414]"
        >
          Submit
        </Link>

        <Link
          href="/explore"
          className="px-6 flex items-center border-l-2 border-[#141414]"
        >
          Search
        </Link>
      </div>

    </nav>
  );
}
