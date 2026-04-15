import { Suspense } from "react";

import Container from "@/components/container";
import TrackingClient from "@/components/tracking-client";

export default function TrackingPage() {
  return (
    <Container className="py-10">
      <Suspense
        fallback={
          <div className="max-w-2xl ui-card p-6 text-sm text-muted">
            Cargando seguimiento…
          </div>
        }
      >
        <TrackingClient />
      </Suspense>
    </Container>
  );
}
