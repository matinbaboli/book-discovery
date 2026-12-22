"use client";
import BookCard from "@/components/BookCard";
import ExtendingSearchbar from "@/components/Minor-Customized-Components/ExtendingSearchbar";
import SelectExpanded from "@/components/Minor-Customized-Components/SelectExpanded";
import SelectFinal from "@/components/Minor-Customized-Components/SelectFinal";
import { useScroll, useSpring, useTransform, motion } from "motion/react";

const sortingOptions = [
  { label: "Oldest", value: "oldest" },
  { label: "Newest", value: "newest" },
  { label: "Lowest Rated", value: "low-rating" },
  { label: "Highest Rated", value: "high-rating" },
];

// i have a cool idea for the scroll behaviour, i took a screen shot and saved it in the public folder for this project. now, the idea is that when we reach the state of the picture, the white drawer-like container for the books doesn't move anymore and the options like sorting and search would stay up there, we just scroll the books

// might be cool to add a setting where the user can change between an infinite scroll or pagination.

const BooksBrowsingPanel = () => {
  return (
    <section className="relative z-10 rounded-t-3xl bg-white px-5 pt-6 pb-10 shadow-[0px_-4px_20px_rgba(0,0,0,0.1)] md:rounded-t-[50px] md:px-14">
      {/* Sticky toolbar */}
      <div className="sticky top-16 z-40 mb-8 flex w-full items-center justify-between bg-white py-3">
        <ExtendingSearchbar />

        <SelectFinal className="lg:hidden" items={sortingOptions} />

        <SelectExpanded className="hidden lg:flex" items={sortingOptions} />
      </div>

      {/* Books */}
      <div className="mx-auto mt-20 grid w-full max-w-340 grid-cols-2 place-items-center gap-y-7 md:grid-cols-3 lg:grid-cols-4">
        <BookCard />
        <BookCard />
        <BookCard />
        <BookCard />
        <BookCard />
        <BookCard />
        <BookCard />
        <BookCard />
      </div>
    </section>
  );
};

export default BooksBrowsingPanel;
