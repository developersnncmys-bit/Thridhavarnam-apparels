'use client';

import { useSearchParams } from 'next/navigation';
import ApparelsShopView from '@/components/apparels/ApparelsShopView';
import ApparelsWishlistView from '@/components/apparels/ApparelsWishlistView';

// Branches /apparels/shop between the browse view and the wishlist view
// based on ?wishlist=1 — mirrors how the sarees ShopView handles the
// same query param. Kept as a client component because it reads search
// params; the parent page still provides a Suspense boundary.
export default function ApparelsShopRouter() {
  const params = useSearchParams();
  if (params.get('wishlist') === '1') {
    return <ApparelsWishlistView />;
  }
  return <ApparelsShopView />;
}
