import { PageRoute, Product } from '../types/store';

const BRAND_NAME = 'PLAYPEN';
const DEFAULT_IMAGE = '/assets/products/p6_playpen_bag_rings_1.jpg';
const DYNAMIC_LD_ID = 'playpen-dynamic-ldjson';

const ROUTE_META: Record<
  PageRoute,
  {
    title: string;
    description: string;
    noindex?: boolean;
  }
> = {
  home: {
    title: 'PLAYPEN — Luxury Baby Playpens & Play Mats UAE',
    description:
      'Shop breathable mesh baby playpens, HDPE activity fences, waterproof folding play mats, and ocean balls in the UAE with free delivery over AED 750.',
  },
  shop: {
    title: 'Shop All Baby Playpens & Play Mats UAE | PLAYPEN',
    description:
      'Browse all PLAYPEN UAE baby playpens, HDPE activity play yards, foldable waterproof XPE play mats, and BPA-free ocean balls with Cash on Delivery.',
  },
  collections: {
    title: 'Playpen & Play Mat Collections UAE | PLAYPEN',
    description:
      'Explore PLAYPEN UAE collections: Mesh Playpens, Gate & Activity Yards, Waterproof XPE Play Mats, and BPA-Free 5.5cm Ocean Ball Sets.',
  },
  mesh: {
    title: 'Breathable Mesh Baby Playpens UAE | PLAYPEN',
    description:
      'Shop 360-degree breathable cationic mesh baby playpens in 120×120 cm and 150×180 cm with pull rings, pit balls, and travel carry bags across the UAE.',
  },
  large: {
    title: 'Extra-Large HDPE Gate & Activity Playpens UAE | PLAYPEN',
    description:
      'Heavy-duty food-grade HDPE baby play yards with walk-through safety gates, basketball hoops, and spinning activity toys. Cash on Delivery across UAE.',
  },
  foldable: {
    title: 'Waterproof Foldable XPE Baby Play Mats UAE | PLAYPEN',
    description:
      'Shop reversible waterproof foldable XPE foam baby play mats in 120×120×1 cm and extra-thick 150×180×1.3 cm for indoor and outdoor UAE homes.',
  },
  balls: {
    title: 'Crush-Proof BPA-Free 5.5cm Ocean Balls UAE | PLAYPEN',
    description:
      'Safe phthalate-free, BPA-free 5.5 cm plastic ball pit balls in 50-piece pastel and 100-piece vibrant sets for playpens across Dubai and the UAE.',
  },
  about: {
    title: 'About PLAYPEN UAE — Baby Safety & Materials',
    description:
      'Discover how PLAYPEN designs breathable mesh playpens, food-grade HDPE fences, and cushioned waterproof XPE mats for families across all 7 Emirates.',
  },
  journal: {
    title: 'Parent Buying Guides & Safety Journal | PLAYPEN UAE',
    description:
      'Read UAE parent guides on choosing between mesh playpens and HDPE activity fences, selecting play mat thickness, and creating safer baby play zones.',
  },
  contact: {
    title: 'Contact & WhatsApp Concierge UAE | PLAYPEN',
    description:
      'Reach PLAYPEN UAE concierge via WhatsApp (+92 334 627 5976) or Dubai Design District showroom desk for size advice, delivery updates, and wholesale.',
  },
  privacy: {
    title: 'Privacy Policy | PLAYPEN UAE',
    description:
      'Learn how PLAYPEN collects, protects, and lets you delete your account profile, UAE delivery addresses, and order records.',
  },
  terms: {
    title: 'Terms of Service & Cash on Delivery Policy | PLAYPEN UAE',
    description:
      'Review PLAYPEN UAE terms of service, AED pricing, 14-day return policy, and Cash on Delivery across Dubai, Abu Dhabi, Sharjah, and all Emirates.',
  },
  checkout: {
    title: 'Secure Checkout (Cash on Delivery) | PLAYPEN UAE',
    description: 'Complete your PLAYPEN UAE Cash on Delivery order.',
    noindex: true,
  },
  'order-confirmation': {
    title: 'Order Confirmation | PLAYPEN UAE',
    description: 'Your PLAYPEN UAE order has been confirmed.',
    noindex: true,
  },
  account: {
    title: 'My Account & Order Tracking | PLAYPEN UAE',
    description: 'Manage your PLAYPEN UAE orders, saved addresses, and wishlist.',
    noindex: true,
  },
  admin: {
    title: 'Store Admin Console | PLAYPEN UAE',
    description: 'PLAYPEN internal store management.',
    noindex: true,
  },
};

function toAbsoluteUrl(pathOrUrl: string, origin: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin}${cleanPath}`;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMetaTag(attr: 'name' | 'property', key: string): void {
  if (typeof document === 'undefined') return;
  const el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function setCanonicalLink(href: string): void {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setDynamicJsonLd(payload: Record<string, unknown> | null): void {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById(DYNAMIC_LD_ID);
  if (!payload) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = DYNAMIC_LD_ID;
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify(payload);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function applyPageSeo(params: {
  route: PageRoute;
  selectedProduct: Product | null;
  products: Product[];
}): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const origin = window.location.origin;
  const { route, selectedProduct, products } = params;

  if (selectedProduct) {
    const productUrl = `${origin}/?product=${encodeURIComponent(selectedProduct.id)}`;
    const primaryImage = toAbsoluteUrl(selectedProduct.image || DEFAULT_IMAGE, origin);
    const galleryImages = (selectedProduct.gallery || [])
      .map((g) => toAbsoluteUrl(g.src, origin))
      .filter(Boolean);
    const allImages = Array.from(new Set([primaryImage, ...galleryImages]));

    const minPrice = selectedProduct.priceAed;
    const maxPrice = selectedProduct.priceRangeMaxAed;
    const priceLabel = maxPrice
      ? `AED ${minPrice.toFixed(0)}–${maxPrice.toFixed(0)}`
      : `AED ${minPrice.toFixed(2).replace(/\.00$/, '')}`;

    const shortName =
      selectedProduct.name.length > 52
        ? `${selectedProduct.name.slice(0, 49).trim()}...`
        : selectedProduct.name;
    const title = `${shortName} (${priceLabel}) | ${BRAND_NAME} UAE`;
    const description = `${selectedProduct.subtitle}. ${selectedProduct.dimensions} · ${selectedProduct.material}. Shop in UAE with Cash on Delivery and fast courier shipping.`;

    document.title = title;
    setMetaTag('name', 'description', description.slice(0, 160));
    setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');
    setCanonicalLink(productUrl);

    setMetaTag('property', 'og:type', 'product');
    setMetaTag('property', 'og:url', productUrl);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description.slice(0, 190));
    setMetaTag('property', 'og:image', primaryImage);
    setMetaTag('property', 'og:image:alt', selectedProduct.name);
    setMetaTag('property', 'product:price:amount', String(minPrice));
    setMetaTag('property', 'product:price:currency', 'AED');
    setMetaTag(
      'property',
      'product:availability',
      selectedProduct.inStock ? 'in stock' : 'out of stock'
    );

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description.slice(0, 190));
    setMetaTag('name', 'twitter:image', primaryImage);

    const offer = maxPrice
      ? {
          '@type': 'AggregateOffer',
          priceCurrency: 'AED',
          lowPrice: minPrice.toFixed(2),
          highPrice: maxPrice.toFixed(2),
          offerCount: selectedProduct.sizes.length,
          availability: selectedProduct.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
          url: productUrl,
        }
      : {
          '@type': 'Offer',
          priceCurrency: 'AED',
          price: minPrice.toFixed(2),
          availability: selectedProduct.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
          itemCondition: 'https://schema.org/NewCondition',
          url: productUrl,
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingDestination: {
              '@type': 'DefinedRegion',
              addressCountry: 'AE',
            },
          },
        };

    setDynamicJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: selectedProduct.categoryLabel,
              item: `${origin}/?route=${encodeURIComponent(selectedProduct.category)}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: selectedProduct.name,
              item: productUrl,
            },
          ],
        },
        {
          '@type': 'Product',
          name: selectedProduct.name,
          description: selectedProduct.description,
          sku: selectedProduct.id,
          image: allImages,
          material: selectedProduct.material,
          brand: { '@type': 'Brand', name: BRAND_NAME },
          category: selectedProduct.categoryLabel,
          aggregateRating: selectedProduct.rating
            ? {
                '@type': 'AggregateRating',
                ratingValue: String(selectedProduct.rating),
                reviewCount: String(selectedProduct.reviewCount || 5),
                bestRating: '5',
                worstRating: '1',
              }
            : undefined,
          offers: offer,
        },
      ],
    });
    return;
  }

  const meta = ROUTE_META[route] || ROUTE_META.home;
  const canonicalUrl =
    route === 'home' ? `${origin}/` : `${origin}/?route=${encodeURIComponent(route)}`;
  const ogImage = toAbsoluteUrl(DEFAULT_IMAGE, origin);

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag(
    'name',
    'robots',
    meta.noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1'
  );
  setCanonicalLink(canonicalUrl);

  removeMetaTag('property', 'product:price:amount');
  removeMetaTag('property', 'product:price:currency');
  removeMetaTag('property', 'product:availability');

  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:image', ogImage);
  setMetaTag('property', 'og:image:alt', 'PLAYPEN UAE Baby Playpens & Play Mats');

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'twitter:image', ogImage);

  if (meta.noindex) {
    setDynamicJsonLd(null);
    return;
  }

  const visibleProducts =
    route === 'mesh' || route === 'large' || route === 'foldable' || route === 'balls'
      ? products.filter((p) => p.category === route && p.active !== false)
      : products.filter((p) => p.active !== false);

  const graph: Record<string, unknown>[] = [];

  if (route !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: meta.title.split('|')[0].trim(), item: canonicalUrl },
      ],
    });
  }

  if (
    route === 'home' ||
    route === 'shop' ||
    route === 'collections' ||
    route === 'mesh' ||
    route === 'large' ||
    route === 'foldable' ||
    route === 'balls'
  ) {
    graph.push({
      '@type': 'CollectionPage',
      name: meta.title,
      description: meta.description,
      url: canonicalUrl,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: visibleProducts.length,
        itemListElement: visibleProducts.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${origin}/?product=${encodeURIComponent(p.id)}`,
          name: p.name,
        })),
      },
    });
  }

  if (route === 'home' || route === 'contact') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Does PLAYPEN deliver across all Emirates in the UAE with Cash on Delivery?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. PLAYPEN delivers across Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain with Cash on Delivery. Delivery is free on orders of AED 750 or more, or a flat AED 45 below AED 750.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are PLAYPEN playpens and XPE play mats BPA-free and baby-safe?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. All PLAYPEN cationic mesh playpens, food-grade HDPE activity fences, waterproof XPE foam play mats, and 5.5cm ocean pit balls are non-toxic, BPA-free, phthalate-free, and built with anti-pinch corners.',
          },
        },
        {
          '@type': 'Question',
          name: 'What sizes are available for PLAYPEN baby playpens and foldable mats?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Playpens and waterproof folding play mats are offered in popular 120×120 cm apartment sizes and roomy 150×180 cm villa lounge sizes.',
          },
        },
      ],
    });
  }

  setDynamicJsonLd({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
