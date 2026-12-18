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
    <Card className="relative mx-auto w-42.5 max-w-sm rounded-none pt-0">
      <div className="relative overflow-hidden rounded-xl">
        <div className="absolute inset-0 z-30 bg-linear-to-t from-black/80 from-0% to-40%" />
        <Image
          src="/test-cover.jpg"
          alt="placeholder"
          className="relative z-20 object-cover dark:brightness-40"
          width={170}
          height={255}
        />
        <span className="absolute bottom-0 z-30 flex w-full justify-center pb-2.5">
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
