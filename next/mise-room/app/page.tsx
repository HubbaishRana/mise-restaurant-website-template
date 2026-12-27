/*! The room · Next.js page · Motionmart · Mise pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put MiseRoom.tsx and mise-room.ts in components/mise/.
// MiseRoom starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import MiseRoom from '@/components/mise/MiseRoom';

export default function Page() {
  return (
    <main>
      <MiseRoom />
    </main>
  );
}
