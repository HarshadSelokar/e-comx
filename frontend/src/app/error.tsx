"use client";

import { useEffect } from "react";

import { ErrorState } from "@/components/common/error-state";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorState title="Application error" description={error.message} onRetry={reset} />;
}
