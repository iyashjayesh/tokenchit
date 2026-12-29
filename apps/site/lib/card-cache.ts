import { dangerouslyDeleteByTag, invalidateByTag } from "@vercel/functions";

/*
 * The card endpoint is cached at Vercel's edge for hours, and its URL never changes, so without
 * this a fresh publish stayed invisible until the cached copy happened to expire. Verified
 * against production: a profile synced minutes earlier still served an 18-day-old card from
 * the CDN while a cache-busting query on the same URL returned the new figures. Every write
 * that changes what a card shows now clears that handle's copy by tag.
 *
 * Lowercased because handles are stored lowercase but the card URL keeps whatever case the
 * embedder typed, and tags are case-sensitive: /api/card/Octocat.svg and /octocat.svg are two
 * cache entries that must share one tag.
 */
export function cardTag(handle: string): string {
  return `card:${handle.toLowerCase()}`;
}

/**
 * New figures for a handle. Stale-while-revalidate: the next viewer may get the old card once
 * while the new one renders, which is the cheap path and fine for a number going up.
 *
 * A failed purge never fails the write it follows - the data is already stored and the cache
 * still expires on its own - but it is logged, because a silent failure here is exactly the
 * bug this file exists to fix. Off Vercel (local dev) both calls are no-ops.
 */
export async function refreshCard(handle: string): Promise<void> {
  try {
    await invalidateByTag(cardTag(handle));
  } catch (err) {
    console.error(`card cache invalidation failed for @${handle}`, err);
  }
}

/**
 * A card that must stop showing what it showed: an account deleted, or submissions held back
 * for review. Hard delete, so the next request renders fresh instead of serving the old figures
 * one more time - for a deletion request, "once more" is not acceptable.
 */
export async function purgeCard(handle: string): Promise<void> {
  try {
    await dangerouslyDeleteByTag(cardTag(handle));
  } catch (err) {
    console.error(`card cache purge failed for @${handle}`, err);
  }
}
