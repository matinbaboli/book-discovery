import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Rating from "./Minor-Customized-Components/Rating";

const BookCard = () => {
  return (
    <Card className="group relative w-48 cursor-pointer rounded-2xl px-2 py-1 transition-colors duration-300 hover:bg-gray-100 sm:w-70 md:w-58 lg:w-60 xl:w-75 2xl:w-80">
      <div className="relative overflow-hidden rounded-tl-md rounded-tr-4xl rounded-br-4xl rounded-bl-md border border-l-7 border-normal-text">
        {/* gradient */}
        <div className="absolute inset-0 z-30 bg-linear-to-t from-black/60 from-0% to-transparent to-25% transition-opacity duration-300 group-hover:opacity-60" />

        <Image
          src="/test-cover.jpg"
          alt="placeholder"
          className="relative z-20 w-48 scale-101 object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-105 group-hover:contrast-110 group-hover:saturate-105 sm:w-70 md:w-58 lg:w-60 xl:w-75 2xl:w-80 dark:brightness-40"
          width={170}
          height={255}
        />
        <span className="absolute bottom-0 z-30 flex w-full justify-start pb-2.5 pl-2">
          <Rating rating={4.6} />
        </span>
      </div>
      <CardHeader className="p-0">
        <CardTitle className="font-sans text-xl font-medium tracking-wide text-normal-text">
          The Gene: An Intimate History
        </CardTitle>
        <CardDescription className="text-xs font-light tracking-wide text-normal-text">
          Christopher Ruocchio
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex items-center gap-1 bg-transparent p-0 pt-2.5">
        <span className="text-sm font-medium text-main-dark">Ebook</span>
        <span className="relative -top-0.5 text-gray-400">.</span>
        <span className="text-sm font-medium text-gray-400">Eng</span>
      </CardFooter>
    </Card>
  );
};

export default BookCard;
