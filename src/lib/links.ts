/**
 * The external storefront. Shop links should use useShopLink()
 * (hooks/use-shop-link.ts), which only falls back to this while the
 * in-app shop is hidden by the hide-cbcp-shop flag - use this directly
 * only where the link is explicitly about the external store.
 */
export const EXTERNAL_SHOP_URL = 'https://creepybutcutepress.mayhem.my/';
