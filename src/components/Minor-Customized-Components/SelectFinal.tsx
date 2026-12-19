import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SelectFinal = ({
  className,
  items,
}: {
  className?: string;
  items: { label: string; value: string }[];
}) => {
  return (
    <div className={className}>
      <Select items={items} defaultValue="light">
        <SelectTrigger className="border-0 font-medium">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export default SelectFinal;
