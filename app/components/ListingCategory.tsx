"use client";

import { IconType } from "react-icons";

const ListingCategory = ({
  icon: Icon,
  desc,
  label,
}: {
  label: string;
  icon: IconType;
  desc: string;
}) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-row items-center gap-4">
        <Icon size={40} className="text-neutral-600" />

        <div className="flex flex-col">
          <div className="font-semibold text-lg">{label}</div>

          <div className="font-light text-neutral-500">{desc}</div>
        </div>
      </div>
    </div>
  );
};

export default ListingCategory;
