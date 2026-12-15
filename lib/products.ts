// Photos of parts moulded at AD Polymers (also on the Google Business Profile).
// `industry` must match an INDUSTRIES slug in lib/catalog.ts — the photo then also shows on that industry page.
export type ProductPhoto = { src: string; alt: string; name: string; industry: string };

export const PRODUCT_PHOTOS: ProductPhoto[] = [
  {
    src: '/images/products/pp-measuring-cups-10ml.webp',
    alt: 'Transparent PP measuring cups with 2.5, 5, 7.5 and 10 ml graduations moulded by AD Polymers',
    name: 'PP measuring cups (10 ml)',
    industry: 'pharmaceutical-measuring-caps',
  },
  {
    src: '/images/products/appliance-control-knobs.webp',
    alt: 'Black injection moulded appliance control knobs with red and blue indicator inserts',
    name: 'Appliance control knobs',
    industry: 'consumer-goods',
  },
  {
    src: '/images/products/threaded-plastic-cap.webp',
    alt: 'White injection moulded threaded plastic cap with locking tab',
    name: 'Threaded plastic cap',
    industry: 'consumer-goods',
  },
  {
    src: '/images/products/gas-cylinder-trolley.webp',
    alt: 'Orange moulded plastic gas cylinder trolley with four castor wheels',
    name: 'Cylinder trolley with castors',
    industry: 'consumer-goods',
  },
];
