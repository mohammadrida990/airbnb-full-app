"use client";

import { useCallback } from "react";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

type CounterProps = {
  title: string;
  subtitle: string;
  value: number;
  onChange: (v: number) => void;
};

const Counter = ({ onChange, subtitle, title, value }: CounterProps) => {
  const onAdd = useCallback(() => {
    onChange(value + 1);
  }, [onChange, value]);

  const onReduce = useCallback(() => {
    if (value === 1) {
      return;
    }

    onChange(value - 1);
  }, [value, onChange]);

  return (
    <div className="flex flex-row justify-between items-center">
      <div className="flex flex-col">
        <div className="font-medium">{title}</div>

        <div className="font-light text-gray-600">{subtitle}</div>
      </div>

      <div className="flex flex-row items-center gap-4">
        <div
          onClick={onReduce}
          className="flex justify-center items-center hover:opacity-80 border-[1px] border-neutral-400 rounded-full w-10 h-10 text-neutral-600 transition cursor-pointer"
        >
          <AiOutlineMinus />
        </div>

        <div className="font-light text-neutral-600 text-xl">{value}</div>

        <div
          onClick={onAdd}
          className="flex justify-center items-center hover:opacity-80 border-[1px] border-neutral-400 rounded-full w-10 h-10 text-neutral-600 transition cursor-pointer"
        >
          <AiOutlinePlus />
        </div>
      </div>
    </div>
  );
};

export default Counter;
