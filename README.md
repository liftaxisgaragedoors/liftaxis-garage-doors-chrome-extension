# LiftAxis Garage Doors — Chrome Extension

The official Chrome extension for **LiftAxis Garage Doors**, a garage door
company based in Hamilton, Ontario.

🔗 **Website: https://liftaxisgaragedoors.com/**

## About LiftAxis Garage Doors

LiftAxis Garage Doors serves Hamilton and nearby communities in Ontario,
Canada. We handle residential, commercial and industrial garage doors:

- **Repair** — broken springs and cables, stuck and noisy doors, doors off
  their tracks
- **Installation** — new garage doors, including insulated doors
- **Openers** — repair and installation, including LiftMaster, Chamberlain
  and myQ, plus remotes and keypads
- **24/7 emergency service** — same-day service where possible (subject to
  availability)

We offer free estimates on new installs and a 1-year warranty on our work.

- **Address:** 192 Hughson Street North, Hamilton, ON L8L 7Z9, Canada
- **Phone:** +1 (905) 518-2302
- **Hours:** 7 AM–9 PM daily, 24/7 emergency service
- **Service areas:** Hamilton, Ancaster, Stoney Creek, Dundas, Burlington,
  Brantford, Oakville, Milton, Mississauga, Grimsby, St. Catharines,
  Niagara Falls, Thorold, Guelph, Kitchener, Waterloo

## The extension

The source for the Chrome extension lives in [`extension/`](extension/).

It is a small, single-purpose helper (Manifest V3) for our customers:

- One-tap call to our 24/7 emergency line
- A quick troubleshooting checklist for the most common problems
  (photo-eye sensors, broken spring, door off track, opener power)
- Our hours, service areas and a link to the website

The extension collects no data. It asks for no permissions beyond what the
popup itself needs, and it contains no remote code.

### Install from source (for testing)

1. Open `chrome://extensions` in Chrome.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the `extension/` folder.

## Cost calculator extension

The source for a second extension, the LiftAxis Garage Door Cost
Calculator, lives in [`calculator/`](calculator/).

It estimates a repair or new door cost from our published pricing
(repairs $150–$450, spring replacement up to $550, standard new
double door $1,900–$3,800), with a 10% first-time customer or senior
discount toggle. Jobs without a published price show a free estimate
instead of a made-up number. It collects no data and needs no
permissions.

Load it unpacked from `calculator/` the same way as above, or zip its
contents and upload it to the Chrome Web Store Developer Dashboard
(listing copy in `calculator/LISTING.md`, assets in
`calculator/store/`).

### Publish to the Chrome Web Store

1. Zip the contents of `extension/` (not the folder itself).
2. Upload the zip in the
   [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).
3. Fill in the store listing (listing assets are in `extension/store/`),
   then submit for review.

## License

MIT — see [LICENSE](LICENSE).
