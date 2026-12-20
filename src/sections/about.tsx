export default function About() {
  return (
    <section className="w-full flex items-center flex-col px-5 sm:px-8 py-8">
      <h1 className="text-[40px] sm:text-[52px] lg:text-[68px] leading-[1.05] text-center font-bebas text-[#141414]">
        Made by users.{" "}
        <span className="text-[#e2621b] italic text-[#2c2c2c]">
          Shared with everyone
        </span>
        .
      </h1>

      <p className="font-poppins text-[#141414] text-center text-[16px] sm:text-[19px] lg:text-[22px] max-w-3xl mt-1 sm:mt-4">
        PaperConfigs is a community-driven collection of{" "}
        <a
          className="font-bold text-[#e2621b]"
          href="https://play.google.com/store/apps/details?id=com.paperlauncher&hl=en_US&pli=1"
        >
          Paper Launcher
        </a>{" "}
        configurations.
        Discover setups created by others, share your own, and find new ways to
        customize your home screen.
      </p>
    </section>
  );
}