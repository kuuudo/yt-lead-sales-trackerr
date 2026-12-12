---
title: "Lead Source Tracking: How to Record Where Every Lead Came From"
seo_title: "Lead Source Tracking: Know Where Leads Come From | VSTRK"
description: "Lead source tracking records where each lead came from. Learn hidden form fields, how to keep UTM data between pages, and how to check it works."
status: published
date: 2026-12-12
primary_keyword: "lead source tracking"
card_summary: "How to record where each lead came from: tagged links, hidden form fields, keeping UTM data between pages, and testing that the source reaches your records."
related: ["guides/utm-tracking-guide", "guides/dark-social-tracking", "guides/create-tracking-link"]
---

Lead source tracking means saving where each lead came from on the lead's own record, not just in an analytics report. The usual method is to tag your links with UTM parameters, copy those tags into hidden form fields when someone signs up, and send the fields to your CRM or spreadsheet. Then you can compare sources by leads and customers, not just visits.

## Why lead source gets lost

Analytics tools know about sessions. Your form or CRM knows about people. They do not talk to each other by default, so the question "which post produced this lead?" has no answer, even if your analytics shows the traffic arriving from that post.

The tags are in the URL when a visitor lands. Unless something copies them into the form, they disappear the moment the visitor moves to another page or submits. The fix is a hidden form field: it reads the campaign data from the page address when someone submits the form, so the source is saved with the lead. Everything below is about making that happen reliably.

## Four ways to record a lead's source

| Method | How it works | Weak spot |
| --- | --- | --- |
| UTM tags plus hidden fields | Tags in the link are copied into invisible form fields | Breaks if the tags are missing or lost between pages |
| A unique link per placement | Each post or partner has its own link, and the link's activity is tied to leads | Only covers people who clicked that link |
| Asking "how did you hear about us?" | The person tells you | Answers are vague, but they catch what links miss |
| Referrer data | The site that sent the visitor | Often blank for apps and private messages |

Most setups work best with the first two for accuracy, plus the third as a safety net for [dark social](/m/guides/dark-social-tracking/), where no tag exists.

## Set up hidden-field tracking in six steps

### 1. Tag every link you control

Each post, video, email or partner needs its own tagged link. The [step-by-step tracking link guide](/m/guides/create-tracking-link/) covers building and naming them, and the [UTM source guide](/m/guides/utm-source/) explains the most important tag. An example:

```
https://example.com/offer?utm_source=instagram&utm_medium=social&utm_campaign=winter-launch&utm_content=bio-link
```

### 2. Add one hidden field per tag

In your form tool, add a hidden or short-text field for each tag you want to keep, named exactly like the tag. Do this on every form you want to track. Start with source, medium, campaign and content.

### 3. Fill the fields from the URL

Some form tools fill hidden fields from the page address automatically. Others need a small script. Moving values from the address into fields is not automatic in every system. In Marketo, for example, community answers say the hidden fields have to be added to the form first. Check your tool's documentation before assuming it works.

### 4. Keep the values between pages

Visitors rarely sign up on the page they land on. They read, click around, then come back to a form. If the tags only live in the first URL, they are gone by then. The fix is to store them when the visitor arrives and read them back when the form loads. A minimal example (adapt it to your site and check your consent rules for browser storage):

```html
<script>
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const params = new URLSearchParams(window.location.search);
  keys.forEach((key) => {
    const value = params.get(key);
    if (value) localStorage.setItem(key, value);
  });
  document.addEventListener("DOMContentLoaded", () => {
    keys.forEach((key) => {
      const field = document.querySelector('input[name="' + key + '"]');
      if (field) field.value = localStorage.getItem(key) || "";
    });
  });
</script>
```

This keeps the most recent tagged visit, which behaves like last-touch credit. If you want a record of the first visit as well, store a second set of values the first time only.

### 5. Map the fields to your records

Send the hidden fields to matching fields in your CRM or spreadsheet. If the names do not line up, the data arrives but lands nowhere.

### 6. Test with a fake lead

Open a tagged link in a private window, fill in the form with a test name, and check the record. Do this for each form. Delete the test record afterwards.

## Why the source is sometimes blank

If leads arrive with empty source fields, look at these causes first:

- **The link had no tags.** Untagged links, such as ones copied from the address bar, carry no source.
- **The field is missing or misspelled.** The name in the form must match the tag exactly.
- **The visitor moved pages and nothing stored the tags.** See step 4.
- **The form is hidden for returning visitors.** Nothing captures the tags on that visit.
- **The visit came through private sharing.** A link pasted into a chat may arrive without a usable source.

## What to do with the data

Once each lead has a source, the report becomes simple. This table is hypothetical, to show the shape:

| Source | Leads | Customers | Lead to customer |
| --- | --- | --- | --- |
| youtube / video | 40 | 6 | 15% |
| instagram / social | 90 | 3 | 3% |
| newsletter / email | 25 | 7 | 28% |

Instagram sends the most leads and the fewest buyers per lead. Without the source on each record, you would only see "135 leads" and could not tell. For crediting more than one touch, see [multi-touch attribution](/m/guides/multi-touch-attribution/).

## FAQ

### What is lead source tracking?

It is saving where each lead came from, such as a platform, post or partner, on the lead's own record so you can compare sources by outcomes.

### Do I need a CRM?

No. A spreadsheet works for a small volume. Hidden fields can feed a sheet as easily as a CRM, as long as the columns match.

### Is a UTM tag the same as a lead source?

No. A UTM tag labels a visit. A lead source is that label saved on a person's record. The [UTM tracking guide](/m/guides/utm-tracking-guide/) explains the tags.

### Why do some leads show "direct"?

Direct usually means no source was passed. That can be an untagged link, a private share, or a lost tag. Not all of it is recoverable.

## From lead source to revenue with VSTRK

VSTRK is pronounced "views track". It gives each post, video or partner its own tracking link, including on your own tracking domain such as go.yourdomain.com/1234, then follows those clicks through to leads, calls, purchases and Stripe revenue. It works across Instagram, X, YouTube, LinkedIn, Facebook, Reddit, TikTok, Threads and Twitch.

Views and watch time still come from each platform's own analytics. VSTRK covers what happens after the click.

There is a 3-day free trial, then $15 USD per week. To see which source your leads and revenue came from, [start a free trial](/start).
