import { Suspense } from 'react';
import type { Metadata } from 'next';
import ApparelsShopRouter from '@/components/apparels/ApparelsShopRouter';

export const metadata: Metadata = {
  title: 'New In · Apparels · Thridha Varnam',
  description:
    'The newest hand-finished kurtas, lehengas, anarkalis, churidars and shararas — filter by silhouette, occasion and price.',
};

export default function ApparelsShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ApparelsShopRouter />
    </Suspense>
  );
}
