"use client";

import React, { PropsWithChildren } from "react";

const Container = ({ children }: PropsWithChildren) => {
  return (
    <div className="mx-auto px-2 sm:px-2 md:px-10 xl:px-0 max-w-[2550px] h-8">
      {children}
    </div>
  );
};

export default Container;
