# Pending legal tasks

Open items from the legal review (privacy and intellectual property). Mark each one as
done (and update [ASSETS.md](../ASSETS.md)) when it is resolved.

## Intellectual property (PI-01)

- [ ] **Review or recreate the technology logos.** The 11 SVG files in
  `public/images/logos/` were taken from public web pages without recording their
  source or license. The plan is to review them and, where there is any doubt, draw
  original SVGs. Until then:
  - [ ] Record the source URL and license of every logo that is kept (see `ASSETS.md`).
  - [ ] **PHP logo:** its metadata says CC BY-SA 3.0 (author Colin Viebrock), which
    requires attribution. Add the credit, or replace the file.
  - [ ] Check the brand/trademark guidelines of each owner (Oracle for Java and MySQL,
    the Python Software Foundation, Meta, MongoDB, Laravel, OpenJS...). Using a logo to
    identify the technology is usually acceptable, but some owners restrict modified or
    recolored versions.
  - [ ] If logos are redrawn, avoid copying the official shapes too closely, and note in
    `ASSETS.md` that the new files are own work.
- [x] **Favicon.** The default (starter template) favicon was replaced by an own placeholder
  icon, generated from `assets-src/`.
- [ ] **Final icon design.** Replace the placeholder masters in `assets-src/` (icon, maskable
  icon and social image) and run `npm run generate:icons`. See `docs/favicon-guide.md`.
- [x] **Java Collections diagram.** Replaced by an own SVG (`public/images/java-collections.svg`);
  the third-party image from akcoding.com was removed.
- [x] `CONTENT_LICENSE.md` now excludes logos and third-party material.

## Privacy (PRIV-08)

The site loads no third-party resources, uses no cookies or local storage, and has no
analytics. The only third party is the host:

- [ ] **Vercel (hosting).** It processes the visitors' IP addresses in its server logs.
  Check Vercel's Data Processing Addendum and how it covers transfers outside the EEA
  (Standard Contractual Clauses and/or the EU-US Data Privacy Framework) and note the
  result here. If the site grows to include analytics or other services, create a full
  inventory (service, purpose, data, country, legal basis, contract).
- [ ] **Re-run the third-party scan on every release:** `npm run build && npm run check:third-party`.
  It fails if any page loads a resource from another domain.

## Done

- [x] PRIV-09: no web fonts are loaded from third parties (system fonts only).
- [x] PI-04: the site does not publish photos of people.
