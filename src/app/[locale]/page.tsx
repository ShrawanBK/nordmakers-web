import { ArrowRightIcon } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";

import { LocaleSwitcher } from "@/features/locale-switch";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/shared/components/shadcn-ui/alert";
import { Button } from "@/shared/components/shadcn-ui/button";

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function IndexPage({ params }: Props) {
  // Await the params before using them
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <LocaleSwitcher />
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
        <Alert className="max-w-md my-4 animate-pulse">
          <AlertTitle>Nordic founders already speak English.</AlertTitle>
          <AlertDescription>
            Nobody is amplifying their story — until now.
          </AlertDescription>
        </Alert>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row animate-bounce">
          <Button size="lg">
            Get Featured
            <ArrowRightIcon />
          </Button>
        </div>
      </main>
    </div>
  );
}
