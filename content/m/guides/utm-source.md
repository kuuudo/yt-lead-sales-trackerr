---
title: "utm_source: What to Use for Each Platform, Partner and Newsletter"
seo_title: "utm_source: Values to Use for Every Platform | VSTRK"
description: "Learn what utm_source means, which values to use for YouTube, TikTok, Instagram, X, LinkedIn, newsletters and partners, and how to keep names consistent."
status: published
date: 2026-12-04
primary_keyword: "utm_source"
card_summary: "What utm_source means and which values to use for YouTube, TikTok, Instagram, X, LinkedIn, newsletters and partners so reports stay clean."
related: ["guides/utm-tracking-guide", "guides/utm-medium", "tools/utm-link-builder"]
---

`utm_source` is the UTM parameter that says where a click came from. It is the specific place: a platform like `youtube`, a newsletter, or a partner's name. In Google Analytics 4 it appears as the source in your traffic reports, so the values you choose become the row labels you read every week.

This guide explains what `utm_source` does, which values to use for the platforms creators publish on, and how to keep the names consistent so one source does not split into five rows.

## What utm_source means

A tagged link carries at least a source, a medium and a campaign. Google's [URL builder documentation](https://support.google.com/analytics/answer/10917952) lists `utm_source` as the referrer, with examples such as `google` and `newsletter4`, and says you should always use source, medium and campaign together.

The source and medium answer two different questions:

- `utm_source`: which specific place sent this click? Example: `youtube`.
- `utm_medium`: what type of channel was it? Example: `video`. See the [utm_medium guide](/m/guides/utm-medium/).

In GA4, the combined value shows up as Session source / medium in the Traffic acquisition report. A link looks like this:

```
https://example.com/offer?utm_source=youtube&utm_medium=video&utm_campaign=december-launch
```

For all the parameters together, see the [UTM tracking guide](/m/guides/utm-tracking-guide/).

## utm_source values to use for each platform

The simplest rule is to use the platform's name in lowercase, written the same way every time. Google's guidance is to use one unique source for each distinct platform, such as Facebook, Instagram or TikTok.

This table uses the nine platforms VSTRK supports. The medium column follows the channel rules explained in the [utm_medium guide](/m/guides/utm-medium/).

| Where the link is shared | utm_source | utm_medium |
| --- | --- | --- |
| YouTube video description | `youtube` | `video` |
| TikTok video or bio | `tiktok` | `video` |
| Twitch stream panel or chat | `twitch` | `video` |
| Instagram post, reel or bio | `instagram` | `social` |
| X post | `x` | `social` |
| LinkedIn post | `linkedin` | `social` |
| Facebook post | `facebook` | `social` |
| Reddit post | `reddit` | `social` |
| Threads post | `threads` | `social` |
| Newsletter | `newsletter` | `email` |

If you need to compare individual videos or posts on the same platform, keep the source as the platform and put the difference in the campaign or in `utm_content`. The [utm_content guide](/m/guides/utm-content/) covers that.

## utm_source for newsletters, partners and influencers

Not every source is a platform.

- **Newsletters.** Use `newsletter`, or your newsletter's name if you run more than one, and set the medium to `email`.
- **Partners and influencers.** Use the partner's name, for example `janedoe`. Hootsuite's guidance for influencer and partner campaigns points the same way. Pair it with `utm_medium=affiliate` if you want these links grouped as Affiliates in GA4.
- **Podcasts.** Use the show's name as the source and `audio` as the medium.
- **Other websites.** Use the site's name as the source and `referral` as the medium.

If you track many partners, give each one a separate link so you can compare them. [Partner tracking links](/m/features/partner-tracking-links/) do this without tagging each link by hand.

## How to keep utm_source consistent

Inconsistent names are the main reason source reports get messy.

- **Use lowercase.** Google states that parameter values are case sensitive, so `utm_source=google` and `utm_source=Google` are treated as different values.
- **Pick one spelling per platform.** `youtube`, `yt` and `YouTube` would show up as three sources. Google's own guidance notes you can use short forms such as `fb` and `insta` for granular reporting, but only if you use them every time.
- **Decide on X once.** If older links use `twitter`, either keep using it or switch to `x` from a specific date and note the change in your records. Mixing both splits the history.
- **Avoid spaces and special characters.** Use hyphens between words.
- **Write the list down.** One short document with every approved source value is enough.
- **Generate links instead of typing them.** The free [UTM link builder](/m/tools/utm-link-builder/) keeps the structure the same each time.

## Common utm_source mistakes

- **Using the medium as the source.** `utm_source=social` tells you nothing about which platform. Be specific, as Hootsuite advises, so you can compare one platform with another.
- **Using your own domain as the source.** IONOS recommends a term such as `internal` instead, because your own domain name can confuse your analytics.
- **Tagging only the source.** A link with a source and no medium or campaign leaves the report incomplete. Google recommends setting all the relevant parameters together.
- **Changing names mid-campaign.** A mid-campaign rename splits one campaign across two rows.
- **Different names for paid and organic by accident.** If you want to compare organic and paid posts, change the medium, not the source.

## utm_source FAQ

### Is utm_source required?

Yes. Google's guidance is to always use source, medium and campaign together, and some systems ignore tags that are incomplete.

### What is the difference between utm_source and utm_medium?

The source is the specific place, such as `youtube`. The medium is the type of channel, such as `video`.

### Is utm_source case sensitive?

Yes. Google states that `utm_source=google` and `utm_source=Google` are different values.

### What utm_source should I use for a partner?

Use the partner's name in lowercase. This lets you compare partners in the same report.

### Can I make up my own utm_source values?

Yes. The source can be any label you choose. Keep a written list so every link uses the same names.

### Where do I see utm_source in GA4?

In the Traffic acquisition report, using Session source or Session source / medium.

## From sources to revenue

`utm_source` tells analytics where a visit started, but it does not say who bought. VSTRK gives each post, video or partner its own tracking link across Instagram, X, YouTube, LinkedIn, Facebook, Reddit, TikTok, Threads and Twitch, and connects clicks to leads, calls, purchases and Stripe revenue, so you can compare sources by money, not only by visits.

VSTRK has a 3-day free trial, then costs $15 USD per week. If you want to try it, you can [start a free trial](/start).
