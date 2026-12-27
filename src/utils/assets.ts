// Adds the site's base path (e.g. /jaykar-organics/) to asset paths.
export const assetUrl = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;