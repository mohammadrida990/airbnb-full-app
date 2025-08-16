"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

const Logo = () => {
  const router = useRouter();

  return (
    <Image
      alt=""
      src="/assets/logo.svg"
      className="hidden md:block h-15 cursor-pointer"
      height={100}
      width={100}
      priority
      onClick={() => router.push("/")}
    />
  );
};

export default Logo;
