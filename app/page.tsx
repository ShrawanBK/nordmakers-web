import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          src="/logo.svg"
          alt="Nordmakers logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-sm font-semibold tracking-widest text-black uppercase dark:text-zinc-50">
            Video-first · English · Nordic
          </h1>
          <h1 className="max-w-xs text-5xl sm:text-7xl lg:text-8xl leading-none tracking-tight text-black dark:text-zinc-50">
            Nordic stories. Global stage.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            We amplify the founders, startups, and immigrant-built businesses
            shaping the Nordic north — told in English, for the world.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="#"
            rel="noopener noreferrer"
          >
            Get Featured
          </a>
        </div>
      </main>
    </div>
  );
}
