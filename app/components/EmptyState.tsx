"use client";

import { useRouter } from "next/navigation";
import Heading from "./Heading";
import Button from "./Button";
import React from "react";

type EmptyStateProps = {
  title?: string;
  subtitle?: string;
  showReset?: boolean;
  children?: React.ReactNode;
};
const EmptyState = ({
  title = "No excat match",
  showReset,
  subtitle = "Try change or remove filters",
  children,
}: EmptyStateProps) => {
  const router = useRouter();

  return (
    <div className="flex flex-col justify-center items-center gap-2 h-[60vh]">
      <Heading title={title} subtitle={subtitle} center />

      <div className="mt-4 w-47">
        {showReset && (
          <Button
            outline
            label="remove all filters"
            onClick={() => router.push("/")}
          />
        )}
      </div>

      {children ?? children}
    </div>
  );
};

export default EmptyState;
