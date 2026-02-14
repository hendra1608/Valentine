'use client';

import { useSearchParams } from 'next/navigation';
import AppLayout from '@/components/Layout/AppLayout';
import { ValentineCard } from '@/components/Valentine/ValentineCard';
import { Suspense } from 'react';

function ValentineContent() {
  const searchParams = useSearchParams();
  const toName = searchParams.get('to') || 'Kamu';

  return <ValentineCard toName={toName} />;
}

export default function Home() {
  return (
    <AppLayout>
      <Suspense fallback={<div>Loading magic...</div>}>
        <ValentineContent />
      </Suspense>
    </AppLayout>
  );
}
