import { FC, HTMLAttributes } from "react";

type Props = {
  quantity: number;
  price?: number;
} & HTMLAttributes<HTMLDivElement>;

export const AddButton: FC<Props> = (props) => {
  const { price } = props;

  return (
    <div {...props} className="size-26 p-1 text-white rounded-full  text-3xl font-semibold   cursor-pointer hover:bg-blue-secondary    border flex justify-center items-center  border-t-4 border-r-4 bg-blue-primary border-blue-secondary">
      + {price}
    </div>
  );
};
