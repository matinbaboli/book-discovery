"use client";
import Image from "next/image";
import { Button } from "../ui/button";
import { useState } from "react";
import { ButtonGroup } from "@/components/ui/button-group";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";

const ExtendingSearchbar = () => {
  const [isSearchBarExtended, SetIsSearchBarExtended] = useState(false);

  return (
    <div className="flex">
      {/* <ButtonGroup> */}
      <Input
        className={`h-9 ${isSearchBarExtended ? "w-40 sm:w-96 lg:w-85 xl:w-96" : "w-0 border-0 p-0"} rounded-r-none border-r-0 transition-all duration-300 ease-in-out focus-visible:border-main-light`}
        id="input-button-group"
        placeholder="Type to search..."
      />
      <Button
        variant="outline"
        size="icon-lg"
        className={isSearchBarExtended ? `rounded-l-none` : ""}
        onClick={() => SetIsSearchBarExtended(!isSearchBarExtended)}
      >
        {isSearchBarExtended ? (
          <X className="size-7 text-main" />
        ) : (
          <Image alt="search" src="/icons/search.svg" width={24} height={24} />
        )}
      </Button>
    </div>
  );
};

export default ExtendingSearchbar;
