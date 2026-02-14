'use client';

import { useSearchParams } from 'next/navigation';
import AppLayout from '@/components/Layout/AppLayout';
import { PureValentineCard } from '@/components/Valentine/PureValentineCard';
import { Suspense } from 'react';

function ValentineContent() {
    const searchParams = useSearchParams();
    const toName = searchParams.get('to') || 'Sayang';

    return <PureValentineCard toName={toName} />;
}

export default function ValentinePage() {
    return (
        <AppLayout>
            <Suspense fallback={<div>Loading romance...</div>}>
                <ValentineContent />
            </Suspense>
        </AppLayout>
    );
}
