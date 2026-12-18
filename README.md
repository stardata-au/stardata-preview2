# stardata.com.au

Static website for Stardata, built with Jekyll and hosted on GitHub Pages.
There's no database, no plugins and no admin login. GitHub rebuilds the site
automatically about a minute after any change is committed.

## Everyday changes

| To change... | Edit |
|---|---|
| Phone, email, address, Bookings link, support link, LinkedIn | `_config.yml` |
| Homepage stats strip | `stats:` in `_config.yml` |
| Service names and homepage tiles | `_data/services.yml` |
| Service page content | `services/*.md` |
| Industries list | `_data/industries.yml` |
| "Trusted by" client names | `_data/clients.yml` (uncomment once approved) |
| Testimonials | `_data/testimonials.yml` (section appears once one exists) |
| Colours | the top of `assets/css/main.css` |
| Logo | upload to `assets/img/` and set `logo:` in `_config.yml` |

Buttons for email, Bookings and support stay hidden until their value is set
in `_config.yml`.

## Publishing an Insights post

1. In GitHub, open the `_posts` folder, then **Add file → Create new file**.
2. Name it `YYYY-MM-DD-short-title.md`, for example `2027-01-15-teams-calling-guide.md`.
3. Paste the template below, write the post in Markdown, and commit.

```markdown
---
title: "Your post title"
category: Guides          # Guides, Security Alerts, News or Case Studies
service: security         # optional: managed-it, networking, security or communications
read_time: 4
summary: One or two sentences shown on the listing cards and at the top of the post.
---

Opening paragraph...

## A heading

More text, **bold**, [a link](/contact/), lists:

- point one
- point two
```

Posts dated in the future won't appear until that date has passed and the site
rebuilds.

Categories are set in `insight_categories:` in `_config.yml`. Add one there to
get a new filter button.
