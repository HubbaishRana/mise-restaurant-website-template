/*! Menu · Next.js page · Motionmart · Mise pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put MiseMenu.tsx and mise-menu.ts in components/mise/.
// MiseMenu starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import MiseMenu from '@/components/mise/MiseMenu';

export default function Page() {
  return (
    <main>
      <MiseMenu />
    </main>
  );
}
