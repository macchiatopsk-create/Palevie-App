import type { StylePiece, StyleId } from "./style";
import { toggleSaved, type SavedItem } from "./wishlist";
import { pushWishlistItem, removeWishlistItem } from "./cloudWishlist";

/** Save or unsave a fashion idea locally and mirror the change to the signed-in remote wishlist, like product hearts. */
export function toggleFashionItem(piece: StylePiece, style: StyleId, toneId: string): { items: SavedItem[]; saved: boolean } {
  const r = toggleSaved(piece, style, toneId);
  if (r.saved) {
    const item = r.items.find(x => x.id === r.id);
    if (item) void pushWishlistItem(item).catch(() => {});
  } else {
    for (const id of r.removedIds) void removeWishlistItem(id).catch(() => {});
  }
  return { items: r.items, saved: r.saved };
}
