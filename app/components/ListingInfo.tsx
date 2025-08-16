"use client";

import { IconType } from "react-icons";
import { SafeUser } from "../types";
import useCountries from "../hooks/useCountries";
import Avatar from "./Avatar";
import ListingCategory from "./ListingCategory";
import Maps from "./Maps";

type ListingInfo = {
  user: SafeUser;
  category:
    | {
        icon: IconType;
        label: string;
        desc: string;
      }
    | undefined;
  desc: string;
  roomCount: number;
  guestCount: number;
  bathroomCount: number;
  locationValue: string;
};
const ListingInfo = ({
  bathroomCount,
  category,
  desc,
  guestCount,
  locationValue,
  roomCount,
  user,
}: ListingInfo) => {
  const { getByValue } = useCountries();

  const coord = getByValue(locationValue)?.latlng;

  return (
    <div className="flex flex-col gap-8 col-span-4">
      <div className="flex flex-col gap-2">
        <div className="flex flex-row items-center gap-2 font-semibold text-xl">
          <div>Hosted by {user.name}</div>

          <Avatar src={user.image} />
        </div>

        <div className="flex flex-row items-center gap-4 font-light text-neutral-500">
          <div>{guestCount} guests</div>

          <div>{roomCount} rooms</div>

          <div>{bathroomCount} bathroom</div>
        </div>
      </div>

      <hr />

      {category && (
        <ListingCategory
          label={category.label}
          desc={category.desc}
          icon={category.icon}
        />
      )}

      <hr />

      <div className="font-light text-neutral-500 text-xl">{desc}</div>

      <hr />

      <Maps center={coord} />
    </div>
  );
};

export default ListingInfo;
