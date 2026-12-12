---
title: "How to Create a Tracking Link for Every Post, Step by Step"
seo_title: "How to Create a Tracking Link (Step by Step) | VSTRK"
description: "Create a tracking link in six steps: pick what to measure, build the link, name it, test it, and record what happens after the click."
status: published
date: 2026-12-12
primary_keyword: "create tracking link"
card_summary: "A step-by-step workflow for creating a tracking link for each post, video or partner, testing it, and recording leads and revenue after the click."
related: ["guides/tracking-url", "tools/utm-link-builder", "features/partner-tracking-links"]
---

To create a tracking link, start with your destination URL, attach tracking data to it (UTM tags, a redirect link, or both), give the link a clear name, and test it before you publish. The part most people skip is the last one: recording what happens after the click. This guide walks through each step and shows how to set up one link per post, video or partner.

If you want the background first, the [tracking URL guide](/m/guides/tracking-url/) explains what a tracking link is and the three main types. This page is the hands-on version.

## Step 1: Decide what you need to know

The method you pick depends on the question you want answered.

| You want to know | Method | What it gives you |
| --- | --- | --- |
| Which source sent a visitor | UTM tags on the URL | Labels that your analytics tool reads when the visitor lands |
| How many people clicked | A redirect or short link | A click count, logged before the visitor reaches your page |
| Which post or partner produced a lead or sale | A unique link per placement, connected to outcomes | Clicks, leads and revenue per link |

Tags label traffic. A redirect link counts clicks. Neither one, on its own, tells you who bought. If revenue is the goal, plan for the third row from the start.

## Step 2: Start from a clean destination URL

Use the exact page you want people to land on, with no extra parameters you do not need. Check it loads, uses https, and matches what the post promises. A tracking link only measures a mismatch. It cannot fix one.

```
https://example.com/offer
```

## Step 3: Add UTM tags

UTM tags are short labels added after a question mark. Each describes where the click came from. In the standard set, `utm_source` names the platform, `utm_medium` the type of channel, and `utm_campaign` the promotion; `utm_content` tells apart links within the same campaign. A hypothetical link for a video description looks like this:

```
https://example.com/offer?utm_source=youtube&utm_medium=video&utm_campaign=winter-launch&utm_content=review-video
```

Use lowercase, no spaces, and the same spelling every time. "Youtube" and "youtube" show up as two different sources in most reports. Each tag has its own guide: [utm_source](/m/guides/utm-source/), [utm_medium](/m/guides/utm-medium/), and the full [UTM tracking guide](/m/guides/utm-tracking-guide/). To avoid typos, build the link with the [UTM link builder](/m/tools/utm-link-builder/).

## Step 4: Give every placement its own link

This is the step that turns a tracking link into a measurement tool. If a video, a bio link and a newsletter all use the same link, you cannot tell them apart afterwards. Create one link per placement, and one per partner or creator.

Decide a naming pattern before you make the first link. For example, platform, then date, then topic:

| Placement | Link name |
| --- | --- |
| YouTube video, review | yt-2026-12-review |
| Instagram bio | ig-bio-evergreen |
| Newsletter, issue 14 | nl-14-offer |
| Partner Dana | partner-dana |

A consistent pattern means that in three months you can still read the report.

## Step 5: Test before you publish

A broken tracking link costs you the traffic and the data. Before you post:

1. Open the link in a private browser window and confirm it lands on the right page.
2. Check the address bar. Your tags should still be there, or the redirect should clearly end on the correct page.
3. Open it on a phone, since most social clicks happen on mobile.
4. Click once and confirm the click shows up in your reporting. Most tools update within minutes, though some analytics reports lag.
5. Delete or flag your test clicks so they do not inflate the numbers.

## Step 6: Track what happens after the click

A click count says people were interested. It does not say anyone bought. Record leads, calls and purchases against the same link that brought the visitor, then compare links by outcome. The [click tracking guide](/m/guides/click-tracking/) explains why click counts mislead on their own, and the example there shows a link with the most clicks and no sales.

## Common mistakes

- **Reusing one link everywhere.** You lose the ability to compare placements.
- **Inconsistent tags.** Mixed capitalisation or spelling splits one source into several.
- **Tagging internal links.** UTM tags belong on links that bring people to your site from outside. On internal links, they can muddy your source reports, so leave them off.
- **Never testing.** A typo in the URL is invisible until a post has already gone out.
- **Stopping at clicks.** Counting traffic without connecting it to revenue leaves the most useful question unanswered.

## FAQ

### Do I need a tool to create a tracking link?

No. You can add UTM tags by hand. A tool helps you keep names consistent, count clicks, and tie links to leads and revenue, which hand-built tags do not do.

### Can I create a tracking link for free?

Yes. UTM-tagged links cost nothing, and your analytics tool reads them. Free link shorteners may limit analytics, so check what each one actually reports. See [free Bitly alternatives](/m/compare/free-bitly-alternative/) for a comparison of what you can track without paying.

### What is the difference between a tracking link and a UTM link?

A UTM link is one kind of tracking link: a normal URL with labels added. Other tracking links are redirect links that count the click themselves. Many setups use both.

### How many tracking links should I make?

One per placement. That means one per post, video, email or partner, since each is a separate chance to see what worked.

## From tracking link to revenue with VSTRK

VSTRK is pronounced "views track". It gives each post, video or partner its own tracking link, including on your own tracking domain such as go.yourdomain.com/1234, and then follows the clicks through to leads, calls, purchases and Stripe revenue. It works across Instagram, X, YouTube, LinkedIn, Facebook, Reddit, TikTok, Threads and Twitch. See [partner tracking links](/m/features/partner-tracking-links/) for how per-person links work.

Views and watch time still come from each platform's own analytics. VSTRK covers what happens after the click.

There is a 3-day free trial, then $15 USD per week. To create your first tracking link, [start a free trial](/start).
