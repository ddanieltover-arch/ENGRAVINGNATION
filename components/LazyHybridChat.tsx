'use client';

import dynamic from 'next/dynamic';

const HybridChat = dynamic(() => import('@/components/HybridChat'), {
  ssr: false,
  loading: () => null,
});

export default function LazyHybridChat() {
  return <HybridChat />;
}
