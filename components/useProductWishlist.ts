"use client";

import { useEffect, useState } from "react";
import { pushWishlistItem, removeWishlistItem } from "@/lib/cloudWishlist";
import { loadWishlist, productKey, toggleProduct, WISHLIST_EVENT, type SavedItem } from "@/lib/wishlist";

export function useProductWishlist() {
  const [items, setItems] = useState<SavedItem[]>([]);
  useEffect(() => {
    const sync = () => setItems(loadWishlist());
    sync();
    window.addEventListener(WISHLIST_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(WISHLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggle(productId: string) {
    const { items: next, saved } = toggleProduct(productId);
    const key = productKey(productId);
    setItems(next);
    if (saved) {
      const item = next.find(entry => entry.id === key);
      if (item) void pushWishlistItem(item).catch(() => {});
    } else {
      void removeWishlistItem(key).catch(() => {});
    }
    return saved;
  }

  return { isSaved: (id: string) => items.some(item => item.id === productKey(id)), toggleProduct: toggle };
}
