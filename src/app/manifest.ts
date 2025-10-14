import type { MetadataRoute } from 'next';
import { manifest } from '@/lib/metadata';

export default function manifestRoute(): MetadataRoute.Manifest {
  return manifest();
}
