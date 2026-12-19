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
import SelectExpanded from "@/components/Minor-Customized-Components/SelectExpanded";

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
      <div className="absolute inset-0 -z-10 bg-[url('/paper-texture.webp')] bg-cover bg-center opacity-75" />

      {/* Gradient */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-main-background from-10% to-transparent to-150%" />

      {/* Content */}
      <div className="flex translate-y-6 flex-col items-center gap-6 px-6 text-center lg:w-215">
        <Image
          width={287}
          height={268}
          alt="Book showcase"
          src="/main-page-books-mobile.png"
          className="h-auto w-64 md:hidden md:w-80"
          priority
        />
        <Image
          width={1037}
          height={314}
          alt="Book showcase"
          src="/main-page-books-desktop.png"
          className="hidden h-auto w-64 md:block md:w-full"
          priority
        />

        <h1 className="mb-4 font-heading text-4xl font-semibold tracking-wide text-heading md:text-5xl lg:text-[55px]">
          Read Something Wonderful
        </h1>
        <p className="mb-4 font-sans text-[15px] tracking-wide text-normal-text sm:w-125">
          Find your next adventure, explore hidden gems, or get a little help
          choosing.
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

const sortingOptions = [
  { label: "Oldest", value: "oldest" },
  { label: "Newest", value: "newest" },
  { label: "Rating", value: "rating" },
];

// might be cool to add a setting where the user can change between an infinite scroll or pagination.
const BooksBrowsingPanel = () => {
  return (
    <section className="w-full rounded-t-3xl bg-white px-5 pt-6 pb-10 shadow-[0px_-4px_20px_rgba(0,0,0,0.1)] md:rounded-t-[50px]">
      <div className="mb-8 flex w-full justify-between">
        <Button variant="outline" size="icon-lg">
          <Image alt="search" src="/icons/search.svg" width={24} height={24} />
        </Button>
        <SelectFinal className="md:hidden" items={sortingOptions} />
        <SelectExpanded className="hidden md:flex" items={sortingOptions} />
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
