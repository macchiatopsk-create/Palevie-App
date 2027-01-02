# Creator pages

`beauty.example/with/<slug>`: a creator's name and line, the 7-question makeup mood quiz,
then their picks with their own links.

## Add a creator (under 5 minutes)

1. Add one entry to the `CREATORS` list in `data/creators.ts`:

```ts
{
  slug: "your-name",                    // a-z, 0-9, hyphens. This becomes the URL.
  name: "Your Name",                    // 40 characters at most
  intro: "One line in your own words.", // 120 at most
  profileUrl: "https://www.instagram.com/your-handle", // optional
  accent: "#B36B8C",                    // optional
  active: true,                         // false takes the page and its links offline
  demo: false,
  picks: [                              // 4 to 10
    {
      id: "rose-tint", title: "Product name", brand: "Brand", category: "Lip tint",
      moods: ["soft", "cool"],          // soft, bright, deep, warm, cool
      note: "Why you like it, in your words.", // 200 at most
      url: "https://example.com/your-own-affiliate-link",
      networkLabel: "Store name",       // button reads "View at Store name"
    },
    // ...at least three more
  ],
  // fallbackPickIds: ["rose-tint"],    // needed only if some mood has no pick
},
```

2. Run `node scripts/test-creator-pages.cjs`. It lists every problem in plain words.
   `next build` also stops on an invalid entry.
3. Merge and deploy as usual.

## Rules

- Paste the creator's link exactly as they give it. It is redirected to byte for byte.
  Palevie's Amazon tag is rejected.
- Do not write notes, quotes or results for a creator. Use their words.
- The quiz gives a makeup mood. Never describe it as a color-season diagnosis.
- Check that each affiliate program the creator uses allows their links on this site,
  and what the creator has to register, before publishing their page.

## Palevie's own picks

Below the creator's picks the page shows "More from Palevie": up to 3 catalog products near the
quiz mood, with Palevie's own Amazon links and their own disclosure. A product the creator
already recommends (same brand and product name) is left out; if none is left, only the link to
our shade pages shows. Nothing to fill in per creator.
Clicks go through `/go/<offer>` with `creator = <slug>` and surface `creator_page_palevie`.

## Counting

Visits, quiz starts (`quiz_intro_started`), completions (`quiz_quick_completed`) and clicks
(`affiliate_outbound_click`, table `outbound_clicks`) carry `creator = <slug>` in their
attribution. Copy link records `result_shared`. The `demo` page records
`retailer_outbound_click` instead, since its links are not affiliate links.
