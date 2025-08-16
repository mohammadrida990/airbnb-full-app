"use client";

import { FieldErrors, FieldValues, UseFormRegister } from "react-hook-form";
import { BiDollar } from "react-icons/bi";

type InputProps = {
  id: string;
  label: string;
  type?: string;
  disabled?: boolean;
  formatePrice?: boolean;
  required?: boolean;
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors;
};
const Input = ({
  errors,
  id,
  label,
  register,
  disabled,
  formatePrice,
  required,
  type,
}: InputProps) => {
  return (
    <div className="relative w-full">
      {formatePrice && (
        <BiDollar
          size={24}
          className="top-5 left-2 absolute text-neutral-700"
        />
      )}

      <input
        id={id}
        disabled={disabled}
        {...register(id, { required })}
        placeholder=" "
        type={type}
        className={`peer bg-white disabled:opacity-70 p-4 pt-6 border-2 rounded-md outline-none w-full font-light transition disabled:cursor-not-allowed ${
          formatePrice ? "pl-9" : "pl-4"
        }  ${
          errors[id]
            ? "border-rose-500 focus:border-rose-500"
            : "border-neutral-300 focus:border-black"
        }`}
      />

      <label
        className={`absolute text-md duration-150 transform -translate-y-3 top-5 z-10 origin-[0] ${
          formatePrice ? "left-9" : "left-4"
        }
        peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4
        ${errors[id] ? "text-rose-500" : "text-zinc-400"}
        `}
      >
        {label}
      </label>
    </div>
  );
};

export default Input;
