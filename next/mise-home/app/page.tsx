/*! Home · Next.js page · Motionmart · Mise pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put MiseHome.tsx and mise-home.ts in components/mise/.
// MiseHome starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import MiseHome from '@/components/mise/MiseHome';

export default function Page() {
  return (
    <main>
      <MiseHome />
    </main>
  );
}
