---
title: "How to See UTM Data in Google Analytics 4 (and Why It Goes Missing)"
seo_title: "How to See UTM Data in Google Analytics 4 | VSTRK"
description: "Learn where UTM data appears in GA4, which dimension shows each parameter, how to compare individual videos or posts, and why tagged links sometimes do not show."
status: published
date: 2026-12-08
primary_keyword: "utm google analytics"
card_summary: "Where UTM data appears in GA4, which dimension shows each parameter, how to compare videos or posts, and why tagged links sometimes go missing."
related: ["guides/utm-tracking-guide", "guides/utm-campaign", "guides/utm-medium"]
---

Once you tag a link with UTM parameters, Google Analytics 4 records the values automatically when someone clicks it and lands on your site. You read them in the Traffic acquisition report, in the Manual report, or in a custom exploration. Each parameter appears under a differently named dimension, which is the part that confuses most people.

This guide shows where to find UTM data in GA4, which dimension matches each parameter, how to compare individual videos or posts, and what to check when tagged traffic does not show up.

## Where to find UTM data in GA4

Google's documentation says that when a user clicks a link with UTM parameters, the values are sent to Analytics and appear in the Traffic acquisition report. You can see Session source / medium, Session medium, Session source and Session campaign there.

The usual path is:

1. Open **Reports**.
2. Go to **Acquisition**.
3. Open **Traffic acquisition**.
4. Choose a dimension such as Session source / medium or Session campaign.

GA4 lets each property customize its report menu, so the labels and positions on your account may differ. If you do not see the report, search for it or ask an editor or administrator to add it to the left navigation.

## Which GA4 dimension shows which UTM parameter

| UTM parameter | Session dimension | First user dimension |
| --- | --- | --- |
| `utm_source` | Session source | First user source |
| `utm_medium` | Session medium | First user medium |
| `utm_campaign` | Session campaign | First user campaign |
| `utm_content` | Session manual ad content | First user manual ad content |
| `utm_term` | Session manual term | First user manual term |

Session source / medium combines the first two into a single value, such as `youtube / video`. The [UTM source guide](/m/guides/utm-source/) and the [UTM medium guide](/m/guides/utm-medium/) explain how to choose values that read well here, and the [UTM campaign guide](/m/guides/utm-campaign/) covers the campaign name.

Note that `utm_content` does not appear under its own name. In GA4 it shows up as manual ad content, so search for that phrase when you add the dimension to a report. See the [utm_content guide](/m/guides/utm-content/).

One more detail: GA4 does not report the value of `utm_id`. It is used for campaign data imports, not for display in reports.

## Session or first user: which to use

- **Session dimensions** tell you what brought the visitor on this visit. Use them to compare campaigns, videos and posts by traffic and conversions.
- **First user dimensions** tell you how a person was first acquired, such as the first source that brought them to your site. Use them to see which channels bring new people.

For content tracking, start with session dimensions. They answer the question "which link sent this visit?"

## The Manual report

Google also offers a Manual report. It is a pre-made report that shows how effective your manually tagged campaigns were at driving traffic. It shows data when you successfully send UTM parameters in the click URL. If you do not see it, it may not be part of your default set of reports, and an editor or administrator can add it to the left navigation.

## How to compare individual videos or posts

The standard report is good for channels. To compare individual videos or posts, use an exploration.

1. Open **Explore** and create a **Free form** exploration.
2. Add the dimensions **Session source / medium**, **Session campaign** and **Session manual ad content**.
3. Add metrics such as **Sessions** and the conversion events you have set up.
4. Drag the dimensions into rows and the metrics into values.
5. Filter by campaign to see one campaign at a time.

For this to work, each video or post needs a different `utm_content` value, for example `video-3-description` or `reel-12-bio`. Without that, GA4 can only tell you the platform.

## Why your UTM data may not show

If tagged traffic is missing or looks wrong, check these first:

- **The link has a typo.** A misspelled parameter name, such as `utm_sorce`, is not recognized.
- **The link was changed by something else.** Some redirects, link wrappers and apps can drop the parameters before the visitor reaches your page. Test the final link in a private window and look at the address bar after the page loads.
- **The values differ in case.** Google states that parameter values are case sensitive, so `YouTube` and `youtube` appear as separate rows.
- **You are looking at the wrong dimension.** Check whether you are viewing session or first user dimensions.
- **You are looking at the wrong date range.** Data can take time to appear, so check again later before assuming the tags failed.
- **GA4 is not installed on the landing page.** The page the link points to must have the tag.
- **Tagged links are used inside your own site.** Internal links can overwrite the original source, so use UTM tags only on links that come from outside.
- **The medium does not match a channel.** The traffic may show up, but in Unassigned or an unexpected channel. See the [UTM medium guide](/m/guides/utm-medium/).

## What GA4 cannot tell you about UTM links

GA4 is good at sessions and the events you configure. It has limits for content tracking:

- **It shows visits, not people.** You see sessions and conversion events, but not which individual lead or customer came from which video unless you build that connection yourself.
- **It does not know about calls or payments by default.** Revenue from a payment processor needs separate setup to appear alongside campaign data.
- **It misses links shared privately.** When viewers pass your link along in messages, you see the visit but not the share. See [dark social tracking](/m/guides/dark-social-tracking/).

## UTM data in Google Analytics FAQ

### Where do I see UTM parameters in GA4?

In Reports, under Acquisition, in the Traffic acquisition report. You can see Session source / medium, Session medium, Session source and Session campaign there.

### Why does utm_content show as manual ad content?

GA4 uses its own dimension names. `utm_content` is reported as manual ad content, so search for that name when you add it to a report.

### What is the difference between session and first user dimensions?

Session dimensions describe the visit. First user dimensions describe how the person was first acquired.

### Why is my UTM traffic in Unassigned?

The medium did not match one of GA4's default channel rules. See the [UTM medium guide](/m/guides/utm-medium/) for values that map cleanly.

### How long until UTM data appears?

It can take some time, so check again later before assuming a link is broken. Test the link first to make sure the parameters reach the page.

### Can GA4 show revenue by UTM campaign?

Only if purchases or conversions are set up as events in GA4. Revenue from outside tools needs a connection of its own.

## From UTM data to revenue

GA4 shows which tagged links sent visits. It does not automatically show which video made money. VSTRK gives each post, video or partner its own tracking link across Instagram, X, YouTube, LinkedIn, Facebook, Reddit, TikTok, Threads and Twitch, and connects clicks to leads, calls, purchases and Stripe revenue, so you can see the outcome beside the link.

VSTRK has a 3-day free trial, then costs $15 USD per week. If you want to try it, you can [start a free trial](/start).
