"use client";
import { useState } from "react";
import { Button } from "../ui/button";

const SelectExpanded = ({
  className,
  items,
}: {
  className?: string;
  items: { label: string; value: string }[];
}) => {
  const [isActive, setIsActive] = useState("newest");
  return (
    <div className={`${className} flex items-center justify-center gap-7`}>
      <h3 className="text-lg font-medium">Sort By</h3>
      <div className="flex gap-1.5">
        {items.map((item, key) => {
          return (
            <Button
              className={`${isActive === item.value ? "text-main" : "text-normal-text"} text-[13px]`}
              key={key}
              variant="link"
              value={item.value}
            >
              {item.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default SelectExpanded;
