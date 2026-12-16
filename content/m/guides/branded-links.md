---
title: "Branded Links: How to Use Your Own Domain for Tracking Links"
seo_title: "Branded Links: Use Your Own Domain to Track | VSTRK"
description: "A branded link uses your own domain, not a generic shortener's. Learn how it works, how to pick a subdomain, and why tracking still matters."
status: published
date: 2026-12-16
primary_keyword: "branded links"
card_summary: "What a branded link is, how to choose a domain and slug, a general setup checklist, and why a custom domain does not replace tracking."
related: ["guides/create-tracking-link", "guides/tracking-url", "compare/free-bitly-alternative"]
---

A branded link is a short URL on a domain you own, such as `go.yourdomain.com/offer`, that redirects to a longer destination page. The reader sees your name in the link before they tap it. That changes how the link looks and who controls it. It does not, on its own, count clicks or tell you who bought, so a branded link is most useful when tracking sits behind it.

## How a branded link is built

A branded link has two parts: a domain (usually a subdomain of a site you already own) and a slug, the text after the slash.

| Part | Example | What it does |
| --- | --- | --- |
| Domain | `go.yourdomain.com` | Shows whose link this is |
| Slug | `/1234` or `/winter-offer` | Identifies the specific link |
| Destination | `https://yourdomain.com/offer?utm_source=...` | Where the visitor ends up |

When someone opens the link, your link tool receives the request, can log it, and then forwards the visitor to the destination. The redirect is what makes both the short URL and the tracking possible. The domain is just the name on the front. The [tracking URL guide](/m/guides/tracking-url/) explains the redirect step in more detail.

## Why creators and small teams use them

- **Trust.** People are more willing to tap a link when they can see who it comes from. Generic shortener domains hide that.
- **Consistency.** Every link carries your name across posts, videos, emails and print.
- **Ownership.** You own the domain, so you decide where it points. If you change tools later, links that live on your own domain can keep working, as long as the new tool serves that domain.
- **Context.** A readable slug gives people a clue about where the link leads before they click.

Link vendors also publish click-through figures that favour branded links. Those numbers come from the vendors, and they measure their own customers, so treat them as a reason to test rather than a promise. A simple test is to post two versions of the same offer, one on a branded link and one on a generic one, and compare conversions, not just clicks.

## Choosing a domain

You have two common options.

**A subdomain of your main site.** For example `go.yourdomain.com` or `links.yourdomain.com`. It costs nothing extra, it is clearly yours, and it inherits the familiarity of the site people already know.

**A separate short domain.** A shorter name can look tidier in print or on screen, but it is another domain to buy, renew and explain.

Whichever you choose, keep it short, readable and obviously tied to your name. Avoid spellings that people will mistype. Once links are printed or published, the domain is hard to change.

## Choosing slugs

Slugs come in two styles:

- **Numbers or short codes**, such as `/1234`. Easy to generate for many links, such as one per post or per partner.
- **Readable words**, such as `/winter-offer`. Better when a link is spoken aloud, printed, or seen on a slide.

You can use both. Use readable slugs where a person will read or type the link, and codes where volume matters. Whatever you pick, name links consistently, as described in the [tracking link guide](/m/guides/create-tracking-link/).

## A general setup checklist

The exact steps depend on your link tool, so follow its own instructions. In general:

1. Decide on the domain or subdomain.
2. In your link tool, add the domain.
3. Add the DNS records the tool gives you at your domain registrar or DNS provider.
4. Wait for the tool to verify the domain. This can take some time.
5. Create a test link and open it in a private browser window and on a phone.
6. Check that the link loads over https and lands on the right page.

If something fails, the cause is usually a mistyped DNS record or a record that has not finished updating.

## What a branded link does not do

A custom domain is branding, not measurement.

- It does not count clicks by itself. The tool behind the domain does.
- It does not tell you which post or partner produced a lead or sale. You still need one link per placement.
- It does not fix a weak offer or a mismatched landing page.

This is a hypothetical example of one domain with several tracked links:

| Placement | Branded link | What you can measure |
| --- | --- | --- |
| YouTube video | `go.yourdomain.com/yt-review` | Clicks, leads, revenue from that video |
| Instagram bio | `go.yourdomain.com/ig-bio` | The same, for the bio link |
| Newsletter issue 14 | `go.yourdomain.com/nl-14` | The same, for that issue |
| Partner Dana | `go.yourdomain.com/dana` | The same, for her audience |

The domain is identical in every row. What makes the data useful is that each row is its own link. The [click tracking guide](/m/guides/click-tracking/) explains why a click count alone is not enough.

## Common mistakes

- **Changing the domain after links are live.** Printed and published links will break.
- **Letting the domain lapse.** If it expires, every link on it stops working.
- **Reusing one branded link everywhere.** It looks consistent but hides which placement worked.
- **Skipping the test.** Always open the link on a phone and in a private window before you publish.
- **Assuming every platform treats links the same way.** Check how a link appears in each place you use it.

## FAQ

### What is a branded link?

A short link that uses a domain you own instead of a generic shortener's domain. It redirects to a longer destination page.

### Do I need to buy a new domain?

Not necessarily. A subdomain of a site you already own, such as `go.yourdomain.com`, works for many people.

### Does a branded link change my tracking?

No. The domain only changes what the link looks like. Tracking depends on the tool that handles the redirect and on giving each placement its own link.

### Can I use free tools for branded links?

Some tools offer custom domains on free plans and some limit them to paid plans. See the [free Bitly alternative comparison](/m/compare/free-bitly-alternative/) for what to look at when comparing free options.

## From branded links to revenue with VSTRK

VSTRK is pronounced "views track". It supports custom tracking domains, such as go.yourdomain.com/1234, and gives each post, video or partner its own tracking link. It then follows those clicks through to leads, calls, purchases and Stripe revenue. It works across Instagram, X, YouTube, LinkedIn, Facebook, Reddit, TikTok, Threads and Twitch.

Views and watch time still come from each platform's own analytics. VSTRK covers what happens after the click.

There is a 3-day free trial, then $15 USD per week. To put your own domain on your tracking links, [start a free trial](/start).
