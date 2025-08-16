"use client";

import { BiSearch } from "react-icons/bi";
import useSearchModal from "../hooks/useSearchModal";
import { useSearchParams } from "next/navigation";
import useCountries from "../hooks/useCountries";
import { useMemo } from "react";
import { differenceInDays } from "date-fns";

const Search = () => {
  const searchModal = useSearchModal();
  const params = useSearchParams();
  const { getByValue } = useCountries();

  const locationValue = params?.get("locationValue");
  const startDate = params?.get("startDate");
  const endDate = params?.get("endDate");
  const guestCount = params?.get("guestCount");

  const locationLabel = useMemo(() => {
    if (locationValue) {
      return getByValue(locationValue as string)?.label;
    }

    return "Anywhere";
  }, [getByValue, locationValue]);

  const durationLabel = useMemo(() => {
    if (startDate && endDate) {
      const start = new Date(startDate as string);
      const end = new Date(endDate as string);

      let diff = differenceInDays(end, start);

      if (diff === 0) {
        diff = 1;
      }
      return `${diff} days`;
    }

    return "Any week";
  }, [endDate, startDate]);

  const guestLabel = useMemo(() => {
    if (guestCount) {
      return `${guestCount} Guests`;
    }

    return "Add guests";
  }, [guestCount]);

  return (
    <div
      onClick={searchModal.onOpen}
      className="shadow-sm hover:shadow-md py-2 border-xs rounded-full w-full md:w-auto transition cursor-pointer"
    >
      <div className="flex flex-row justify-between items-center">
        <div className="px-6 font-semibold text-sm">{locationLabel}</div>

        <div className="hidden sm:block flex-1 px-6 border-x-[1px] font-semibold text-sm text-center">
          {durationLabel}
        </div>

        <div className="flex items-center gap-3 pr-2 pl-6 text-gray-600 text-sm">
          <div className="hidden sm:block">{guestLabel}</div>

          <div className="bg-rose-500 p-2 rounded-full text-white">
            <BiSearch size={18} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
