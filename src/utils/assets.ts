import { assetBase } from '../config';

// Adds the site's base path to asset paths, e.g. /images/x.jpg becomes /jaykar-organics/images/x.jpg
export const assetUrl = (path: string): string =>
    `${assetBase}${path.replace(/^\//, '')}`;