"use client";

import React, { useEffect } from "react";
import EmptyState from "./components/EmptyState";

const Error = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <EmptyState title="Uh Oh" subtitle="Something went wrong">
      {" "}
      <button onClick={() => reset()}>Try again</button>
    </EmptyState>
  );
};

export default Error;
