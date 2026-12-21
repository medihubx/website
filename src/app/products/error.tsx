"use client";

import { RouteError } from "@/components/RouteError";

export default function ProductsError({ error, retry }: { error: unknown; retry: () => void }) {
  return <RouteError error={error} retry={retry} title="The product catalog could not be loaded" />;
}
