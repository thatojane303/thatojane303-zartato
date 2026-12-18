# Market-data source policy

ZarTATO is pre-launch and does not currently have a live market-data source.

## Current implementation

- `oracle/thandi.js` generates a local example price at `R 45.50` per A-Grade 10 kg potato bag.
- The static demo also uses randomly generated values in-browser.
- Neither implementation represents a sourced market price, an oracle, or a ZRT peg.

## Requirements for a live source

Before a live source is advertised, document:

- The provider name and license or terms
- The geographic coverage and potato grade
- The update frequency and timestamp
- How missing or stale data is handled
- Whether data is cached, transformed, or normalized
- Source and methodology links shown in the public interface

No market-data integration should imply that ZRT is backed by potatoes or redeemable for produce.
