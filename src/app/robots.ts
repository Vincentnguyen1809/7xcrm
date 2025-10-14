import type { MetadataRoute } from 'next';
import { robots } from '@/lib/metadata';

export default function robotsRoute(): MetadataRoute.Robots {
  return robots();
}
