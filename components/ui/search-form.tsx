
import Image from "next/image";
import { cn } from "@/lib/utils";
import { RotatingPlaceholder } from "@/components/ui/rotating-placeholder";

type SearchFormProps = {
  placeholder: string;
  prefix?: string;
  placeholders?: string[];
  interval?: number;
  action?: string;
  name?: string;
  className?: string;
};

export function SearchForm({
  placeholder,
  prefix = "Find",
  placeholders,
  interval = 3,
  action = "/experiences",
  name = "q",
  className,
}: SearchFormProps) {
  const items = placeholders?.length ? placeholders : [placeholder];

  return (
    <form
      action={action}
      method="get"
      role="search"
      className={cn(
        "flex h-[51px] w-full items-center rounded-[61px] bg-white/10 px-[18px] backdrop-blur-[27px] backdrop-saturate-150 backdrop-contrast-[105%] shadow-[inset_1px_1px_0_#ffffffff,inset_-1px_-1px_0_#ffffff9c] mx-auto mt-10 max-w-[598px]",
        className,
      )}
    >
      <div className="relative flex h-full min-w-0 flex-1 items-center">
        <input
          type="search"
          name={name}
          aria-label={`${prefix} ${items[0]}`}
          placeholder=" "
          autoComplete="off"
          className="peer h-full w-full min-w-0 appearance-none bg-transparent text-left font-primary text-base font-normal leading-4 tracking-[-0.32px] text-white outline-none max-[459px]:text-xs [&::-webkit-search-cancel-button]:hidden"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center gap-[0.3em] font-primary text-base font-normal tracking-[-0.32px] text-white max-[459px]:text-xs peer-focus:opacity-0 peer-not-placeholder-shown:opacity-0"
        >
          <span className="shrink-0">{prefix}</span>

          <div className="relative h-full min-w-0 flex-1">
            <RotatingPlaceholder
              items={items}
              interval={interval}
              className="left-0 right-0"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        aria-label="Search"
        className="flex shrink-0 cursor-pointer items-center justify-center"
      >
        <Image
          src="/images/search.svg"
          alt="search icon"
          width={20}
          height={20}
        />
      </button>
    </form>
  );
}
