import { FC, HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

type Props = {
  title: string;
  value: number;
  currency?: string;
} & HTMLAttributes<HTMLDivElement>;

export const StatCard: FC<Props> = (props) => {
  const { title, value, currency } = props;

  return (
    <div
      {...props}
      className={twMerge(
        `rounded-xl p-4 flex  flex-col text-white justify-between gap-y-5 border min-w-72 ${props.className} `
      )}
    >
      <h2 className=" text-3xl! font-semibold">{title}</h2>
      <h3 className=" text-3xl!  text-end font-bold">
        {value} {currency && <span className="text-sm">{currency}</span>}
      </h3>
    </div>
  );
};
