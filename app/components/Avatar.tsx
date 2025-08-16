"use client";

import Image from "next/image";

const Avatar = ({ src }: { src?: string | null | undefined }) => {
  return (
    <Image
      alt=""
      className="rounded-full"
      height={30}
      width={30}
      sizes=""
      src={src || "/assets/avatar1.png"}
    />
  );
};

export default Avatar;
