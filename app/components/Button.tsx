"use client";

import { IconType } from "react-icons";

type ButtonProps = {
  label: string;
  disabled?: boolean;
  small?: boolean;
  icon?: IconType;
  outline?: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

const Button = ({
  label,
  onClick,
  disabled,
  icon: Icon,
  outline,
  small,
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative disabled:opacity-70 rounded-lg disabled:cursor-not-allowed hover:opacity-80 transition w-full ${
        outline
          ? "bg-white border-black text-black"
          : "bg-rose-500 text-white border-rose-500"
      }
      ${
        small
          ? "py-1 text-sm font-light border-[1px]"
          : "py-3 text-md font-semibold border-[2px]"
      }
      `}
    >
      {Icon && <Icon size={24} className="top-3 left-4 absolute" />}

      {label}
    </button>
  );
};

export default Button;
