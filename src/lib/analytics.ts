export const analyticsConfig = {
  gaId: process.env.NEXT_PUBLIC_GA4_ID,
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  hotjarId: process.env.NEXT_PUBLIC_HOTJAR_ID,
  hotjarSv: process.env.NEXT_PUBLIC_HOTJAR_SV
};

export function isAnalyticsEnabled() {
  return Boolean(analyticsConfig.gaId || analyticsConfig.metaPixelId || analyticsConfig.hotjarId);
}
