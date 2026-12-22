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
import ExtendingSearchbar from "@/components/Minor-Customized-Components/ExtendingSearchbar";
import HeroSection from "./HeroSection";
import BooksBrowsingPanel from "./BooksBrowsingPanel";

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

const sortingOptions = [
  { label: "Oldest", value: "oldest" },
  { label: "Newest", value: "newest" },
  { label: "Lowest Rated", value: "low-rating" },
  { label: "Highest Rated", value: "high-rating" },
];

// i have a cool idea for the scroll behaviour, i took a screen shot and saved it in the public folder for this project. now, the idea is that when we reach the state of the picture, the white drawer-like container for the books doesn't move anymore and the options like sorting and search would stay up there, we just scroll the books

// might be cool to add a setting where the user can change between an infinite scroll or pagination.
// const BooksBrowsingPanel = () => {
//   return (
//     <section className="rounded-t-3xl bg-white px-5 pt-6 pb-10 shadow-[0px_-4px_20px_rgba(0,0,0,0.1)] md:rounded-t-[50px] md:px-14">
//       <div className="mb-8 flex w-full justify-between">
//         <ExtendingSearchbar />
//         <SelectFinal className="lg:hidden" items={sortingOptions} />
//         <SelectExpanded className="hidden lg:flex" items={sortingOptions} />
//       </div>
//       <div className="mx-auto mt-20 grid max-w-340 grid-cols-2 place-items-center gap-y-7 md:grid-cols-3 lg:grid-cols-4">
//         <BookCard />
//         <BookCard />
//         <BookCard />
//         <BookCard />
//         <BookCard />
//         <BookCard />
//         <BookCard />
//         <BookCard />
//       </div>
//     </section>
//   );
// };

export default MainPage;
