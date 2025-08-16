"use client";

import { useRouter, useSearchParams } from "next/navigation";
import useSearchModal from "../hooks/useSearchModal";
import Modal from "./Modal";
import { useCallback, useMemo, useState } from "react";
import { Range } from "react-date-range";
import CountrySelects, { CountrySelectValue } from "./CountrySelects";
import qs from "query-string";
import { formatISO } from "date-fns";
import Heading from "./Heading";
import Maps from "./Maps";
import Calendar from "./Calendar";
import Counter from "./Counter";

enum STEPS {
  LOCATION = 0,
  DATE = 1,
  INFO = 2,
}

const SearchModal = () => {
  const router = useRouter();
  const params = useSearchParams();
  const searchModal = useSearchModal();

  const [step, setStep] = useState(STEPS.LOCATION);
  const [guestCount, setGustCount] = useState(1);
  const [roomCount, setRoomCount] = useState(1);
  const [bathroomCount, setBathroomCount] = useState(1);
  const [dateRange, setDateRangeCount] = useState<Range>({
    startDate: new Date(),
    endDate: new Date(),
    key: "selection",
  });

  const [location, setLocation] = useState<CountrySelectValue>();

  const onNext = useCallback(() => {
    setStep((v) => v + 1);
  }, []);

  const onBack = useCallback(() => {
    setStep((v) => v - 1);
  }, []);

  const onSubmit = useCallback(() => {
    if (step !== STEPS.INFO) {
      return onNext();
    }

    let currentQuery = {};

    if (params) {
      currentQuery = qs.parse(params.toString());
    }

    const updateQuery: any = {
      ...currentQuery,
      locationValue: location?.value,
      guestCount,
      roomCount,
      bathroomCount,
    };

    if (dateRange.startDate) {
      updateQuery.startDate = formatISO(dateRange.startDate);
    }

    if (dateRange.endDate) {
      updateQuery.endDate = formatISO(dateRange.endDate);
    }

    const url = qs.stringifyUrl(
      {
        url: "/",
        query: updateQuery,
      },
      { skipNull: true }
    );

    setStep(STEPS.LOCATION);
    searchModal.onClose();
    router.push(url);
  }, [
    bathroomCount,
    dateRange.endDate,
    dateRange.startDate,
    guestCount,
    location?.value,
    onNext,
    params,
    roomCount,
    step,
    router,
    searchModal,
  ]);

  const actionLabel = useMemo(() => {
    if (step === STEPS.INFO) {
      return "Search";
    }

    return "Next";
  }, [step]);

  const secondaryActionLabel = useMemo(() => {
    if (step === STEPS.LOCATION) {
      return undefined;
    }

    return "Back";
  }, [step]);

  let bodyContent = (
    <div className="flex flex-col gap-8">
      <Heading
        title="Where do you want to go"
        subtitle="Finf the perfect location"
      />

      <CountrySelects
        value={location}
        onChange={(v) => setLocation(v as CountrySelectValue)}
      />

      <hr />

      <Maps center={location?.latlng} />
    </div>
  );

  if (step === STEPS.DATE) {
    bodyContent = (
      <div className="flex flex-col gap-8">
        <Heading
          title="When do you plan to go"
          subtitle="Make sure every one is free"
        />

        <Calendar
          onChange={(v) => setDateRangeCount(v.selection)}
          value={dateRange}
        />
      </div>
    );
  }

  if (step === STEPS.INFO) {
    bodyContent = (
      <div className="flex flex-col gap-8">
        <Heading title="More info " subtitle="Find your perfect place" />

        <Counter
          title="Gust"
          subtitle="How many gusts are coming"
          value={guestCount}
          onChange={(v) => setGustCount(v)}
        />

        <Counter
          title="Rooms"
          subtitle="How many rooms are coming"
          value={roomCount}
          onChange={(v) => setRoomCount(v)}
        />

        <Counter
          title="Bathrooms"
          subtitle="How many bathrooms are coming"
          value={bathroomCount}
          onChange={(v) => setBathroomCount(v)}
        />
      </div>
    );
  }

  return (
    <Modal
      isOpen={searchModal.isOpen}
      onClose={searchModal.onClose}
      title="Filters"
      actionLabel={actionLabel}
      onSubmit={onSubmit}
      secondaryLabel={secondaryActionLabel}
      secondaryAction={step === STEPS.LOCATION ? undefined : onBack}
      body={bodyContent}
    />
  );
};

export default SearchModal;
