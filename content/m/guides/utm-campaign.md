---
title: "utm_campaign: How to Name Campaigns So Your Reports Stay Clean"
seo_title: "utm_campaign: What It Is and How to Name Campaigns | VSTRK"
description: "Learn what utm_campaign means, how to name campaigns for videos, posts and newsletters, and how it differs from utm_content, with examples that keep GA4 clean."
status: published
date: 2026-12-05
primary_keyword: "utm_campaign"
card_summary: "What utm_campaign means, how to name campaigns for videos, posts and newsletters, and how it differs from utm_content and utm_id."
related: ["guides/utm-tracking-guide", "guides/utm-content", "tools/utm-link-builder"]
---

`utm_campaign` is the UTM parameter that names the effort a link belongs to: a product launch, a sale, a webinar, a series of videos. Source tells you where a click came from and medium tells you the type of channel. Campaign groups all the links that belong to the same push, so you can see how the whole thing performed across platforms.

This guide explains what `utm_campaign` does, how to name campaigns when you publish videos, posts and newsletters, and how it differs from `utm_content` and `utm_id`.

## What utm_campaign means

Google's [URL builder documentation](https://support.google.com/analytics/answer/10917952) tells you to always use `utm_source`, `utm_medium` and `utm_campaign` together when you tag a link. A complete link looks like this:

```
https://example.com/offer?utm_source=youtube&utm_medium=video&utm_campaign=december-launch
```

The campaign value is a label you choose. Shopify's UTM guide describes it as the campaign you see as connected to the link, and says the definition is entirely up to you. Examples from other guides include `black-friday-sale`, `q3-webinar` and `product-launch`.

The other two required parameters have their own guides: [utm_source](/m/guides/utm-source/) and [utm_medium](/m/guides/utm-medium/). The [UTM tracking guide](/m/guides/utm-tracking-guide/) covers all of them together.

## Campaign, content and ID: what goes where

People mix these up, so here is the split:

| Parameter | Question it answers | Example |
| --- | --- | --- |
| `utm_source` | Which place sent the click? | `youtube` |
| `utm_medium` | What type of channel? | `video` |
| `utm_campaign` | Which initiative is this part of? | `december-launch` |
| `utm_content` | Which specific link or version inside it? | `video-3-pinned-comment` |
| `utm_id` | Which campaign ID matches an imported campaign record? | `dec-launch-01` |

The rule of thumb: one campaign, many links. If you promote a December launch with three YouTube videos, two TikToks and a newsletter, all six should share the same `utm_campaign` value. What changes between them is the source, the medium and the content label. The [utm_content guide](/m/guides/utm-content/) covers that last one.

`utm_id` is different from the rest. Google describes it as a campaign ID that identifies a specific campaign or promotion, and says it is required for GA4 data import. Most creators who only tag links by hand can skip it.

## How to name a campaign

A good campaign name is short, readable by anyone on your team, and the same everywhere. Use this pattern:

```
topic-or-offer + period
```

Examples:

- `december-launch`
- `black-friday-2026`
- `webinar-q1`
- `youtube-series-attribution`

Add a date or period when the same campaign type repeats, such as a monthly sale, so this month's results do not blend with last month's. Skip the date when the campaign is a one-off with a clear name.

A few naming rules keep things readable:

- **Use lowercase.** The UK government's analytics team notes that parameters are case sensitive and are reported separately if the format differs.
- **Use hyphens between words.** One GA4 guide points out that `Sept_Bumper_Sales2025`, `Sept-Bumper-Sales2025` and `Sept+Bumper+Sales2025` are treated as different campaign names.
- **Keep the same spelling and case.** The same guide notes that `BookPromo` and `bookpromo` are different campaigns in GA4.
- **Describe the effort, not the platform.** The platform belongs in `utm_source`, so `youtube-spring-sale` repeats information you already have.
- **Keep it short.** If you cannot say it in a few words, the name is probably trying to carry details that belong in `utm_content`.

## Campaign naming examples for creators

| Situation | utm_source | utm_medium | utm_campaign | utm_content |
| --- | --- | --- | --- | --- |
| Launch promoted in a YouTube video | `youtube` | `video` | `december-launch` | `video-3-description` |
| Same launch in a TikTok | `tiktok` | `video` | `december-launch` | `clip-1-bio` |
| Same launch in a newsletter | `newsletter` | `email` | `december-launch` | `main-button` |
| Same launch on LinkedIn | `linkedin` | `social` | `december-launch` | `founder-post` |
| Partner promoting the same offer | `janedoe` | `affiliate` | `december-launch` | `story-link` |

With this setup, filtering GA4 by campaign shows the combined result, and splitting by source shows which platform or partner did the work.

## Mistakes to avoid

- **A new campaign name for every post.** One analytics glossary recommends grouping variations under one campaign and using `utm_content` to separate them. Otherwise reports fill up with one-off rows.
- **Different names for the same campaign.** `december-launch` on YouTube and `dec-launch` in email counts as two campaigns.
- **Leaving campaign out.** A link with source and medium but no campaign loses the grouping you wanted.
- **Putting spaces in the name.** Spaces are usually turned into `+` or `%20` in the link, which makes it harder to read and easy to mistype.
- **Renaming mid-campaign.** A rename splits one campaign into two rows, and links already published keep the old name.
- **Using the campaign name as a catch-all.** Do not pack source, medium, date and creative into one long string.

## How to check campaigns in GA4

In Google Analytics 4, the campaign shows up as Session campaign in the Traffic acquisition report. Add it as a secondary dimension next to Session source / medium to see which links belong to which campaign. If you see several near-identical names, that is the sign your naming has drifted.

Menu names change, so search for the dimension name if the path differs on your account.

## A simple campaign checklist

1. Decide the campaign name before you create any links.
2. Write it down once and copy it each time.
3. Use lowercase with hyphens.
4. Use the same campaign value across every platform that promotes the same thing.
5. Put the differences in `utm_source`, `utm_medium` and `utm_content`.
6. Build links with the free [UTM link builder](/m/tools/utm-link-builder/) so the structure stays the same.

## utm_campaign FAQ

### Is utm_campaign required?

Google's guidance is to always include it along with source and medium. Without it you lose the grouping that makes cross-platform reporting possible.

### What is a good utm_campaign name?

Short, lowercase, hyphenated and descriptive of the effort, such as `black-friday-2026` or `product-launch`.

### What is the difference between utm_campaign and utm_content?

The campaign is the overall initiative. The content label tells apart individual links or versions inside it.

### Is utm_campaign case sensitive?

Yes. In GA4, `BookPromo` and `bookpromo` appear as different campaigns, so pick one format and keep it.

### Can I use the same utm_campaign on different platforms?

Yes, and you should. It lets you see one campaign across YouTube, TikTok, email and partners in the same report.

### What is utm_id for?

It identifies a campaign by ID and is used for GA4 data import. Hand-tagged links do not need it.

## From campaigns to revenue

`utm_campaign` shows which campaigns send visits. It does not tell you which of those visits became leads, calls or customers. VSTRK gives each post, video or partner its own tracking link across Instagram, X, YouTube, LinkedIn, Facebook, Reddit, TikTok, Threads and Twitch, and ties clicks to leads, calls, purchases and Stripe revenue, so you can judge a campaign by what it earned.

VSTRK has a 3-day free trial, then costs $15 USD per week. If you want to try it, you can [start a free trial](/start).
