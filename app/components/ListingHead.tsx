"use client";

import Image from "next/image";
import useCountries from "../hooks/useCountries";
import { SafeUser } from "../types";
import Heading from "./Heading";
import HeartButton from "./HeartButton";

type ListingHead = {
  title: string;
  imageSrc: string;
  locationValue: string;
  id: string;
  currentUser?: SafeUser | null;
};

const ListingHead = ({
  currentUser,
  id,
  imageSrc,
  locationValue,
  title,
}: ListingHead) => {
  const { getByValue } = useCountries();
  const location = getByValue(locationValue);

  return (
    <>
      <Heading
        title={title}
        subtitle={`${location?.region}, ${location?.label}`}
      />

      <div className="relative rounded-xl w-full h-[60vh] overflow-hidden">
        <Image
          alt=""
          fill
          className="w-full object-cover"
          src={imageSrc || "/assets/avatar.png"}
        />

        <div className="top-5 right-5 absolute">
          <HeartButton listingId={id} currentUser={currentUser as SafeUser} />
        </div>
      </div>
    </>
  );
};

export default ListingHead;
