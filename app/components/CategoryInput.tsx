"use client";

import { IconType } from "react-icons";

const CategoryInput = ({
  onClick,
  label,
  icon: Icon,
  selected,
}: {
  onClick: (v: string) => void;
  label: string;
  icon: IconType;
  selected: boolean;
}) => {
  return (
    <div
      onClick={() => onClick(label)}
      className={`transition cursor-pointer rounded-xl p-4 border-2 flex flex-col gap-3 hover:border-black ${
        selected ? "border-black" : "border-neutral-200"
      }`}
    >
      <Icon size={30} />

      <div className="font-semibold">{label}</div>
    </div>
  );
};

export default CategoryInput;
