# Brand mark rights ledger (PRE-02, updated 2026-11-19)

## Current state: marks staged WITHOUT owner permission (owner decision)

On 2026-11-19 the owner decided to use the marks anyway for a non-profit contest demo. The table further down (checked 2026-11-18) records that every owner's published terms do NOT permit this use without written permission or a licence. Staging the files does not change that. If an owner objects, replace the mark with its plain-text name.

Staged files, all obtained through `npx hyperframes media-use resolve --type logo` (provider `thesvg`, repo `glincker/thesvg`, pinned commit `e5957fa742c1ebf6da07ac40665bdd01d8add35f`). Nothing was traced, redrawn or recolored. The licence column is the thesvg repo's tag for the file, not a grant from the trademark owner. Each SVG was scanned for `<script>`, `<image>`, `href`, `url(http...)`, `data:image`, event handlers, `<style>` and `@import`: none found.

| File | Mark | thesvg slug / licence tag | sha256 |
|---|---|---|---|
| `gmail.svg` | Gmail | gmail / CC0-1.0 | `9b364dcd0dab44124af9ba26e42539d89eca3ea925bcfff7c957372042402c60` |
| `google-sheets.svg` | Google Sheets | google-sheets / CC0-1.0 | `d044dfcb9a73cb002262e1d710cd78d79ec7cc3ccd9a4a8bc6ec0ee127eaa023` |
| `slack.svg` | Slack | slack / MIT | `aa643a2b59cb001f8c077dbc00748d84688bc84d0b5025e8316735a2eacde2f1` |
| `zoom.svg` | Zoom | zoom / CC0-1.0 | `041cb7de917b7bd1417f1a556e0c59889d655b966e990bd81bd5ea69b6e8da91` |
| `hubspot.svg` | HubSpot | official HubSpot logo ZIP (https://www.hubspot.com/hubfs/WBZ%202025%20Rebrand/HubSpot%20Logo/HubSpot%20Logo%20Zip/HubSpot%20Logos_2025.zip), `HubSpot_Logo_Primary.svg`, unmodified; replaced the earlier thesvg sprocket (old colour). The file has one inline `<style>` with `fill: #ff4800` only. | `883ba903494b9eb6ae8886f05362eb3914ce1c97a9d347aa50d1fd3464f35893` |
| `chrome.svg` | Chrome | google-chrome / CC0-1.0 | `7b14c49539af01cd91d44c845c2c56eddc1978d36f990c3fc225eccc7bc7aa0b` |
| `macos.svg` | macOS | macos / CC0-1.0 (a plain "macOS" wordmark, unreadable below about 24 px) | `3731d4026353bcbc404ad6f562eb0c3e7d55399c54ca7608595de3d926a19475` |
| `salesforce.svg` | Salesforce (grey tile) | salesforce / MIT | `e7d7a047caeaff2e9deedfe75de5e38c53e20930759ead29e8c54b49ce78fb57` |
| `outlook.svg` | Outlook (grey tile) | microsoft-outlook / MIT | `3bf6ed60dc801bfaee314beb08dafd0fe07fd2ee0fb31a26b1998bb718293594` |
| `excel.svg` | Excel (grey tile) | microsoft-excel / MIT | `2c10a580ba433564322835a7d1000d6dd6c9f780e11c38c31ad093ed06db8211` |
| `teams.svg` | Teams (grey tile) | microsoft-teams / MIT | `752c721eeba1064cb889308a3e7adf677c62700853982f995aa3f87cf718879f` |
| `meet.svg` | Meet (grey tile) | google-meet / CC0-1.0 | `409b4c104e4fc91692b0abb057c0eaee10666a6112f72c76006df68ba371ab42` |
| `edge.svg` | Edge (grey tile) | edge / MIT | `0c8d5ef4ec1067e4ddfd289644716ed6cf1771d15a6d21c823280474cdd5ec13` |
| `netsuite-favicon.png` | NetSuite | favicon.ddg, 48x48 raster of netsuite.com's favicon, no licence tag; chip-size use only | `4eb0d2cc645551c3e91849fc275f9f79ae8e561d9a0392590a19f85408bf19d4` |

Gaps: NetSuite has no SVG in the available libraries; only the 48 px favicon is staged (tiles at 16-24 px are fine, larger is soft). Grey tiles are staged in colour: apply the grey treatment in the UI (for example `filter: grayscale(1)` plus reduced contrast), never recolor the file in place. thesvg also offers `mono` variants for Gmail, Zoom, HubSpot, Chrome, macOS, Meet and Google Sheets; they were not fetched.

## Owner terms checked 2026-11-18 (still true)

Intended use that was tested: a small (16-24 px) logo beside a text label inside an original mock UI, in a promotional demo video for a fictional product. Nothing was traced, redrawn, or recolored. No agreement was accepted, no account was created and no permission request was sent on the owner's behalf.

| Mark | Role | Status | Official source checked | Governing term (verbatim) | Verification |
|---|---|---|---|---|---|
| Gmail | demonstrated | BLOCKED, plain text | https://knowledge.workspace.google.com/admin/getting-started/brand-your-internal-communications-with-google-workspace ; https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/#product-icons | "To use a Google product icon in your work, create a Partner Marketing Hub account to find assets and request permission through our approval form." Workspace kit: "You can use these branding elements in your organization's internal communications. By downloading the elements, you agree to the guidelines for using the Google brand." | Product-icon quote re-read directly on 2026-11-18. Workspace ZIP is a Drive link behind an agreement; not downloaded. |
| Google Sheets | demonstrated | BLOCKED, plain text | same as Gmail | same as Gmail | same |
| Chrome | demonstrated | BLOCKED, plain text | https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/#product-icons | same product-icon rule (account plus permission form) | Re-read directly. No public SVG offered. |
| Google Meet | grey tile | BLOCKED, plain text | same as Gmail | same; recoloring: "...or modify the Google G in any way, including changing the color" (Google G rule; icons need permission anyway) | Re-read directly. |
| Slack | demonstrated | BLOCKED, plain text | https://slack.com/terms-of-service/slack-brand (logo list at https://salesforce.widencollective.com/c/xt57vnlf, sign-in prompt) | "Most uses require a specific written license"; "Do not use 'Slack' or our other trademarks in connection with advertising (search engine or otherwise) without explicit approval from Slack"; "Don't use the Slack logo (with or without your company logo)" | Re-read directly. Request channel named by Slack: help.slack.com. |
| Zoom | demonstrated | BLOCKED, plain text | https://www.zoom.com/en/about/media-kit/ ; https://www.zoom.com/en/trust/terms/ | Terms of Service 16.2: "No rights to use the Zoom Marks are provided to you herein." | Quote from subagent research, not re-read. Media kit shows a PNG; brand portal https://brand.zoom.us/files returned HTTP 403. |
| HubSpot | demonstrated | BLOCKED, plain text | https://legal.hubspot.com/tm-usage-guidelines ; https://www.hubspot.com/newsroom | "You do not use any HubSpot stylized logo, images, product icons, or other HubSpot-owned graphic symbols without HubSpot's express written permission."; "You may not use our marks in any advertising creative or copy (digital, social, PPC or otherwise)."; "Change the color of our logo" is listed under "don't". | Re-read directly. Logo ZIP exists in the newsroom; not downloaded because the published terms do not permit this use. |
| NetSuite | demonstrated | BLOCKED, plain text | https://www.oracle.com/legal/logos/ ; https://www.oracle.com/legal/trademarks/ | "Remember that you are generally not able to use Oracle logos unless you are specifically licensed or authorized to use them." Oracle's trademark page separately: "You may generally use Oracle trademarks to refer to the associated Oracle products or services." (name in text only) | Logos page re-read directly. No NetSuite logo kit found. Request path: trademar_us@oracle.com. |
| macOS | demonstrated | BLOCKED, plain text | https://www.apple.com/legal/intellectual-property/guidelinesfor3rdparties.html ; https://developer.apple.com/licensing-trademarks/files/mac_logo_gdlns.pdf | "You may not use the Apple Logo or any other Apple-owned graphic symbol, logo, or icon on or in connection with web sites, products, packaging, manuals, promotional/advertising materials, or for any other purpose except pursuant to an express written trademark license from Apple..."; "The Mac logo can be used only by authorized licensees who have signed the Mac Logo Trademark License Agreement." | Quotes from subagent research, not re-read. Apple's design resources list a macOS UI kit, not a macOS logo. |
| Salesforce | grey tile | BLOCKED, plain text | https://www.salesforce.com/company/legal/tmcusageguidelines/ ; https://brand.salesforce.com/ | "You may not use any of Salesforce's trademarks or copyrighted material in advertising, marketing, or promotional materials."; "You may not alter or modify any of Salesforce's trademarks in any way." (so greying is not allowed) | Quotes from subagent research, not re-read. |
| Outlook | grey tile | BLOCKED, plain text | https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks ; Microsoft 365 trademark guidelines PDF (cdn-dynmedia-1.microsoft.com ... FY26_Microsoft_365_trademark_guidelines.pdf) | "our logos, app and product icons, illustrations, photographs, videos, and designs can never be used without an express license"; "Don't alter, animate, distort, or misappropriate Microsoft's Brand Assets"; "Avoid using product app icons decoratively or as logos." | Quotes from subagent research, not re-read. |
| Excel | grey tile | BLOCKED, plain text | same as Outlook | same as Outlook | same |
| Teams | grey tile | BLOCKED, plain text | same as Outlook | same as Outlook | same |
| Edge | grey tile | BLOCKED, plain text | Microsoft Edge trademark guidelines 2026 PDF (cdn-dynmedia-1.microsoft.com ... Microsoft_Edge_trademark_guidelines_2026.pdf) | "Do not rotate the icon or change any of the colors." | Quote from subagent research, not re-read. |

## Consequences for builders

- Use the staged marks small (16-24 px) beside the product-name text label, never as the only identifier. Do not invent a letter-mark that imitates a logo. NetSuite uses the 48 px favicon.
- Product names in plain text are referential use. Some owners (Oracle, Slack, HubSpot) ask for a trademark credit line or disclaimer in publications; that conflicts with the no-on-screen-disclosure decision. Put such credits in the submission page or video description, not on screen. This is an open question for the owner.
- PRE-03 targets `demo/oryn-prototype/src/assets/marks/`; copy the staged files there when Bob needs them. If an owner objects later, the route is written permission (Google Partner Marketing Hub approval form; Slack via help.slack.com; HubSpot written permission; Oracle trademar_us@oracle.com; Apple and Microsoft licenses) or replacement with the plain-text name.
