export interface Crumb {
  name: string;
  path?: string;
}

export function breadcrumbJsonLd(site: URL, items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      ...(item.path ? { item: new URL(item.path, site).href } : {}),
    })),
  };
}
