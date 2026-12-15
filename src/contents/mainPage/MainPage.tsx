import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SelectUsable from "@/components/SelectUsable";

const MainPage = () => {
  return (
    <>
      <HeroSection />
      <BooksBrowsingPanel />
    </>
  );
};

const HeroSection = () => {
  return (
    <section className="relative isolate flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-main-background">
      {/* Texture */}
      <div className="absolute inset-0 -z-10 bg-[url('/paper-texture.webp')] bg-cover bg-center opacity-35" />

      {/* Gradient */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-main-background to-transparent" />

      {/* Content */}
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <Image
          width={287}
          height={268}
          alt="Book showcase"
          src="/main-page-books-mobile.png"
          className="h-auto w-64 md:w-80"
          priority
        />

        <h1 className="font-heading text-4xl font-semibold tracking-wide text-heading md:text-5xl lg:text-6xl">
          Welcoming Text
        </h1>
        <p className="font-sans text-[15px] font-medium tracking-wide text-normal-text">
          Some other text
        </p>
        <Button size="lg">
          Find me a book
          <Image
            alt="ai-search"
            src="/icons/ai-book-search.svg"
            width={25}
            height={25}
            className="brightness-0 invert"
          />
        </Button>
      </div>
    </section>
  );
};

const BooksBrowsingPanel = () => {
  return (
    <section className="w-full bg-white px-3.5">
      <div className="flex w-full justify-between">
        <Button variant="outline" size="icon-lg">
          <Image alt="search" src="/icons/search.svg" width={24} height={24} />
        </Button>
        <SelectUsable />
      </div>
    </section>
  );
};

export default MainPage;
