"use client";
import { Range } from "react-date-range";
import Calendar from "./Calendar";
import Button from "./Button";

interface ReservationProps {
  price: number;
  totalPrice: number;
  onChangeDate: (value: Range) => void;
  dateRange: Range;
  onSubmit: () => void;
  disabled: boolean;
  disabledDates: Date[];
}

const ListingReservation = ({
  dateRange,
  disabled,
  disabledDates,
  onChangeDate,
  onSubmit,
  price,
  totalPrice,
}: ReservationProps) => {
  return (
    <div className="bg-white border-[1px] border-neutral-200 rounded-xl overflow-hidden">
      <div className="flex flex-row items-center gap-1 p-4">
        <div className="font-semibold text-2xl">$ {price}</div>

        <div className="font-light text-neutral-600">night</div>
      </div>

      <hr />

      <Calendar
        value={dateRange}
        disableDates={disabledDates}
        onChange={(v) => onChangeDate(v.selection)}
      />

      <hr />

      <div className="p-4">
        <Button disabled={disabled} label="Reserve" onClick={onSubmit} />
      </div>

      <div className="flex flex-row justify-between p-4 font-semibold text-lg">
        <div>Total</div>

        <div>$ {totalPrice}</div>
      </div>
    </div>
  );
};

export default ListingReservation;
