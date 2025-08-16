"use client";

import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { SafeUser } from "../types";
import useFavorites from "../hooks/useFavorites";

const HeartButton = ({
  listingId,
  currentUser,
}: {
  listingId: string;
  currentUser: SafeUser | null;
}) => {
  const { hasFavorite, toggleFavorite } = useFavorites({
    listingId,
    currentUser,
  });

  return (
    <div
      onClick={toggleFavorite}
      className="relative hover:opacity-80 transition cursor-pointer"
    >
      <AiOutlineHeart
        size={28}
        className="-top-[2px] -right-[2px] absolute fill-neutral-300"
      />

      <AiFillHeart
        size={24}
        className={hasFavorite ? "fill-rose-500" : "fill-neutral-500/70"}
      />
    </div>
  );
};

export default HeartButton;
