---
title: "utm_medium: Which Values to Use and How GA4 Channel Groups Read Them"
seo_title: "utm_medium: Values to Use and How GA4 Reads Them | VSTRK"
description: "Learn which utm_medium values to use for videos, social posts, email and partners, and how GA4 channel groups read them to avoid Unassigned traffic."
status: published
date: 2026-12-01
primary_keyword: "utm_medium"
card_summary: "Which utm_medium values to use for videos, posts, email and partners, and how GA4 channel groups read them so traffic is not left Unassigned."
related: ["guides/utm-tracking-guide", "tools/utm-link-builder", "features/partner-tracking-links"]
---

`utm_medium` is the UTM parameter that names the type of channel a click came from, such as email, social or video. It looks like a simple label, but it does more work than most people expect. Google Analytics 4 uses the medium, together with the source, to sort your traffic into channels. If you pick a value GA4 does not recognize, your visits can end up in the Unassigned channel or under the wrong heading, and your reports become hard to trust.

This guide explains what `utm_medium` means, which values map to which GA4 channels, and which values to use if you publish videos, posts, newsletters or partner links.

## What utm_medium means

Every tagged link carries a source and a medium. They answer two different questions:

- `utm_source` is the specific origin: `youtube`, `newsletter`, `instagram`, a partner's name.
- `utm_medium` is the kind of channel: `video`, `email`, `social`, `affiliate`.

Google's [URL builder documentation](https://support.google.com/analytics/answer/10917952) advises using one unique medium for each distinct channel, with examples such as `paid_social` and `organic_search`. It also says parameter values are case sensitive, so `utm_source=google` and `utm_source=Google` are different values. The same applies to the medium.

A link with both parameters looks like this:

```
https://example.com/offer?utm_source=youtube&utm_medium=video&utm_campaign=spring-launch
```

For the full set of parameters, see the [UTM tracking guide](/m/guides/utm-tracking-guide/). If you want to tell links apart within a campaign, `utm_content` does that job, which is covered in the [utm_content guide](/m/guides/utm-content/).

## How GA4 uses utm_medium to assign channels

GA4 groups sessions into default channels by applying a fixed set of rules to the source, medium and campaign. These rules are described in Google's [default channel group definitions](https://support.google.com/analytics/answer/9756891). For manually tagged links, the main rules are:

| If the medium is... | GA4 puts the session in... |
| --- | --- |
| `organic` | Organic Search |
| `email` (also `e-mail`, `e_mail`, `e mail`) | Email |
| `affiliate` | Affiliates |
| `referral`, `app` or `link` | Referral |
| `social`, `social-network`, `social-media`, `sm`, `social network` or `social media` | Organic Social |
| Any value containing `video` | Organic Video |
| `audio` | Audio |
| `sms` | SMS |
| `display`, `banner`, `expandable`, `interstitial` or `cpm` | Display |
| `cpc`, `ppc`, `retargeting`, anything starting with `paid`, or anything containing `cp` | A paid channel: Paid Social or Paid Video when the source is a social or video site on Google's lists, otherwise Paid Other |

Two details matter in practice.

**The source can also assign a channel.** Several rules use a list of known sites. For example, a social site in the source can place a session in Organic Social even when the medium is unusual. Google's lists can change, so do not rely on this. Set the medium correctly so the channel does not depend on the list.

**If no rule matches, the session goes to Unassigned.** Google's documentation describes Unassigned as the channel used when no other channel rule matches the data. You cannot change the default rules, but Google says you can ask for a site to be added to its source lists.

## Which utm_medium values to use for videos, posts, email and partners

Creators and small teams rarely run display ads, so a short list of mediums covers most needs. Based on the rules above, these values map cleanly:

| Where you share the link | utm_source | utm_medium | Expected GA4 channel |
| --- | --- | --- | --- |
| YouTube video description | `youtube` | `video` | Organic Video |
| TikTok video | `tiktok` | `video` | Organic Video |
| Live stream | `twitch` | `video` | Organic Video |
| Instagram or LinkedIn post | `instagram`, `linkedin` | `social` | Organic Social |
| Newsletter | `newsletter` | `email` | Email |
| Partner or influencer link | the partner's name | `affiliate` | Affiliates |
| Podcast show notes | the show's name | `audio` | Audio |
| Link on another website | the site's name | `referral` | Referral |
| Paid ad on a social platform | `facebook` | `paid-social` | Paid Social |

The `video` value works because GA4's Organic Video rule accepts any medium that contains the word video. That includes live streams, which is why `video` is a safe choice there too.

## Mistakes that send traffic to Unassigned or the wrong channel

- **Inventing a medium.** Values such as `stream`, `bio` or `yt` match none of the rules above. If the source is also not on one of Google's lists, the session is Unassigned.
- **Using the platform name as the medium.** `utm_medium=instagram` repeats the source and tells GA4 nothing about the channel type. Put the platform in `utm_source` and the channel type in `utm_medium`.
- **Using `newsletter` as the medium.** The Email rule looks for `email`, `e-mail`, `e_mail` or `e mail` in the source or medium. A source and medium that are both `newsletter` do not match it. Use `utm_medium=email`.
- **Letting capitalization drift.** `Email` and `email` are different values in reports, so one channel can split into several rows.
- **Starting an organic medium with "paid".** The paid rule matches anything that starts with `paid` or contains `cp`, so a careless name can pull organic traffic into a paid channel.
- **Mixing two rules.** Pick one value per channel and keep it. Do not use `social` for some YouTube links and `video` for others.

## How to find Unassigned traffic in GA4

1. Open a Traffic acquisition report that uses Session default channel group.
2. Look for the Unassigned row, and add Session source / medium as a secondary dimension to see which values landed there.
3. Fix those values in your links.

Menus change from time to time, so search for the dimension names if the path differs on your account. Links you already published keep their old values. For reporting on past data, you can build a custom channel group in GA4 that groups those values the way you want.

## A simple utm_medium checklist

- Use lowercase and hyphens.
- Pick a short list of about eight mediums and write it down.
- Use `email`, `social`, `video`, `affiliate`, `audio` and `referral` where they apply.
- Put the platform in `utm_source` and the channel type in `utm_medium`.
- Test a link before you publish it, and check that the channel looks right after a few visits.
- Reuse the same values every time. The free [UTM link builder](/m/tools/utm-link-builder/) helps you keep the structure consistent.

## utm_medium FAQ

### Is utm_medium required?

Include it. The medium is one of the main inputs GA4 uses to assign a channel, so a link without one leaves GA4 with much less to go on.

### Can I make up my own utm_medium values?

You can. Analytics will record them. But only values that match Google's channel rules map to a named channel, so custom values often land in Unassigned unless the source is on one of Google's lists.

### What is the difference between utm_source and utm_medium?

The source is the specific origin, such as `youtube`. The medium is the type of channel, such as `video`.

### What utm_medium should I use for YouTube?

Use `video`, with `youtube` as the source. Under Google's rules this maps to Organic Video.

### What utm_medium should I use for partners and influencers?

Use `affiliate`, with the partner's name as the source. This maps to the Affiliates channel, so you can compare partners in one place. See [partner tracking links](/m/features/partner-tracking-links/) for how to give each partner their own link.

## From channels to revenue

`utm_medium` tells your analytics which channel a click came from. It does not tell you who became a lead or paid. VSTRK gives each piece of content its own tracking link across nine platforms and connects clicks to leads, calls, purchases and Stripe revenue, so you can compare channels by results and not only by visits.

VSTRK has a 3-day free trial, then costs $15 USD per week. If you want to see which channels actually bring in business, you can [start a free trial](/start).
