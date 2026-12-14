import type { MetadataRoute } from 'next';

import { files } from '@/content/files';
import { siteUrl } from '@/content/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  return files.map((file) => ({
    url: `${siteUrl}${file.path === '/' ? '' : file.path}`,
    changeFrequency: 'monthly',
    priority: file.path === '/' ? 1 : 0.7,
  }));
}
