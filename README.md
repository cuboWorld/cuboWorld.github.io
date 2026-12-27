# cuboWorld

The cuboWorld personal brand website and games catalog. The homepage introduces
the brand and links to each game's own website; it is not a single game's homepage.
The catalog lists Squish Invaders and BUILDINGFALL.

Visitor-facing copy should introduce the games naturally. "Brand" and "personal
brand" describe the internal site direction, not public identity labels; do not
display those labels or their translations in page copy, metadata or link labels.

- Brand: https://cuboworld.github.io/
- BUILDINGFALL: https://cuboworld.github.io/buildingfall/
- Squish Invaders: https://cuboworld.github.io/squish-invaders/
- Website privacy: https://cuboworld.github.io/#site-privacy
- Authorized ad sellers: https://cuboworld.github.io/app-ads.txt
- Contact: catinyello88@gmail.com

## Languages and source

The brand homepage supports Korean, English, Japanese, Simplified Chinese and
Traditional Chinese (ko, en, ja, zh-Hans, zh-Hant). Use ?lang=ja to link to a specific
language. The selected language is passed to game links. Edit index.html,
assets/brand.css and assets/brand.js for the brand homepage.

## Squish Invaders

Maintain the game page and its five-language policies in [squish-invaders/](squish-invaders/).
Keep /squish-invaders/, /squish-invaders/terms/ and /squish-invaders/privacy/ stable.
The original site was imported from cuboWorld/squish-invaders at commit 681fa59.
Do not present the game's terms as brand-wide terms. The game operator remains cuboWorld.

## BUILDINGFALL

The public game page lives in `buildingfall/` in this site repository. Keep the private Unity project separate. The static page uses artwork and captures from the game and loads the stadium video only on request. The language selector uses the same five codes as the catalog. Update the Korean HTML and the translations in `buildingfall/assets/game.js` together. Keep the Android status as coming soon until the store listing is available.

The Android game privacy policy is at https://cuboworld.github.io/buildingfall/privacy/ and covers the five site languages. Maintain all five articles in buildingfall/privacy/index.html together. Keep /privacy/ working for Squish Invaders.

Use https://cuboworld.github.io/buildingfall/terms/ for the Android game's Terms of Service. Keep the five articles and their effective dates in `buildingfall/terms/index.html` in sync. Both BUILDINGFALL policies use `buildingfall/assets/policy.css` and `policy.js`. The root `/terms/` link still belongs to Squish Invaders.

## Hosting and compatibility

Buildless HTML, CSS and JavaScript. GitHub Pages publishes main from the repository
root, with .nojekyll. No installation or build is needed. Run
`python -m http.server 4173 --bind 127.0.0.1` from this directory to preview the catalog
and both games together. Publish updates for all three through this repository.

/privacy/ and /terms/ are legacy redirects to the game's new documents. They preserve
query strings and fragments, including account deletion anchors. Keep these available
for existing app and store links. JavaScript-disabled visitors can use the five-language
links on each redirect page.

Squish Invaders and BUILDINGFALL share one AdMob publisher. Keep one copy of the
publisher entry in [app-ads.txt](app-ads.txt) at the hostname root. Use each game's
own page as its developer website on Google Play. Keep robots.txt and sitemaps
aligned with the public routes.
The website uses no third-party analytics or ad trackers.

## Previous site

The Jekflix version is retained on codex/backup-jekflix-20261116, at commit
ca01beb7c312ece7efb65b0773228cf775fc4f1d. Its template code and assets are not reused.

Game artwork and branding belong to their respective rights holders. This repository
does not grant a license to reuse them.
