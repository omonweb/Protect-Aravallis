import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";
import { StudioClient } from "./StudioClient";

export const metadata: Metadata = {
  title: "Save Aravalli — Studio",
  robots: {
    index: false,
    follow: false,
  },
};

async function ConnectionMarker() {
  await connection();
  return null;
}

export default function StudioPage() {
  return (
    <>
      <Suspense fallback={null}>
        <ConnectionMarker />
      </Suspense>
      <StudioClient />
    </>
  );
}
