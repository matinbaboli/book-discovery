import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SelectFinal from "@/components/Minor-Customized-Components/SelectFinal";
import BookCard from "@/components/BookCard";

const MainPage = () => {
  return (
    <>
      <HeroSection />
      <div className="relative z-10 w-full">
        <BooksBrowsingPanel />
      </div>
    </>
  );
};

const HeroSection = () => {
  return (
    <section className="sticky top-0 isolate z-0 flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-main-background">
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
    <section className="w-full rounded-t-2xl bg-white px-5 pt-6 pb-10 shadow-[0px_-4px_20px_rgba(0,0,0,0.1)]">
      <div className="mb-8 flex w-full justify-between">
        <Button variant="outline" size="icon-lg">
          <Image alt="search" src="/icons/search.svg" width={24} height={24} />
        </Button>
        <SelectFinal />
      </div>
      <div className="grid grid-cols-2 gap-y-7">
        <BookCard />
        <BookCard />
        <BookCard />
        <BookCard />
      </div>
    </section>
  );
};

export default MainPage;
