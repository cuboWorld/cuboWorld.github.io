# Squish Invaders official website

The public website for cuboWorld's Android game Squish Invaders (꾹디펜스).
This directory contains public website files and artwork. The Unity source stays private.

- Game: https://cuboworld.github.io/squish-invaders/
- Privacy: https://cuboworld.github.io/squish-invaders/privacy/
- Terms: https://cuboworld.github.io/squish-invaders/terms/
- Brand and games catalog: https://cuboworld.github.io/
- Support: catinyello88@gmail.com

The homepage and policies support Korean, English, Japanese, Simplified Chinese and
Traditional Chinese (ko, en, ja, zh-Hans, zh-Hant). Homepage languages use ?lang=ja;
policies use #ja. Account deletion anchors are #delete-data for Korean and
#delete-data-en, #delete-data-ja, #delete-data-zh-Hans, #delete-data-zh-Hant.

## Hosting and preview

GitHub Pages publishes the main branch of cuboWorld/cuboWorld.github.io.
Keep /squish-invaders/ in asset and navigation paths in both HTML and JavaScript.

For a local preview, follow the [repository instructions](../README.md) and
open /squish-invaders/ on the local server.

## Maintenance

- Keep five languages, localized game logos and policy anchors aligned.
- Google Play listing: https://play.google.com/store/apps/details?id=com.cuboworld.squishinvaders
- The five official, unmodified Google Play badges are served locally. See the
  [Google Play badge resources](https://play.google.com/intl/en_us/badges/).
- Keep policies aligned with actual shipped functionality. The current game is free,
  uses optional rewarded ads, and offers optional Google Play Games cloud saves on Android
  from version 0.1.20 (22). Keep the deletion path for older versions available.
  Do not publish internal-test roadmaps or unverified recovery promises as user terms.
- The catalog and legacy /privacy/ and /terms/ redirects live one directory up.
  Keep redirects and deletion anchors working.
- app-ads.txt and robots.txt are shared across games at the hostname root.
  Keep https://cuboworld.github.io/app-ads.txt available for AdMob discovery.
- No third-party analytics or tracking scripts are installed on this website.

Game artwork and branding belong to their respective rights holders. This repository
does not grant a license to reuse them.
