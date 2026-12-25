"use client";
import { useEffect } from "react";
import Link from "next/link";
import type { ColorMoodId } from "@/lib/colorDiscovery";
import { forgetFriend, friendLinkOpened, friendQuizHref } from "@/lib/friendCompare";

/** The friend page's one button, plus the once-per-browser "opened" count. */
export default function FriendLanding({ mood, id, className }: { mood: ColorMoodId; id: string | null; className: string }) {
  useEffect(() => { friendLinkOpened(mood, id); }, [mood, id]);
  // A tap starts a fresh comparison, even if an earlier one was dismissed.
  return <Link className={className} href={friendQuizHref(mood, id)} onClick={forgetFriend}>Find my makeup mood →</Link>;
}
