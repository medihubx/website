"use client";

import { RouteError } from "@/components/RouteError";

export default function MediaError({ error, retry }: { error: unknown; retry: () => void }) {
  return <RouteError error={error} retry={retry} title="Articles could not be loaded" />;
}
