/*! Reserve · Next.js page · Motionmart · Mise pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put MiseReserve.tsx and mise-reserve.ts in components/mise/.
// MiseReserve starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import MiseReserve from '@/components/mise/MiseReserve';

export default function Page() {
  return (
    <main>
      <MiseReserve />
    </main>
  );
}
