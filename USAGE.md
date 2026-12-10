# Card Show Companion MVP

No build dependencies: serve this directory over HTTPS or localhost. For local development run `python -m http.server 8000` and open http://localhost:8000. Do not open index.html using file:// because CSV fetch and service workers require a web origin.

- Inventory starts from data/pokemon.csv and data/mtg.csv. Prices are user-provided snapshots, not live quotes. Pokémon data is normalized from the TCGplayer export; a blank price remains unknown.
- Use the bottom navigation to switch between inventory, offer and history. Select quantities using +/−. Tap a card price to correct it.
- Enter a vendor amount and choose cash or trade. Expected payout is a slider; effective payout is amount divided by selected market value. A trade records total agreed trade value, not incoming card inventory.
- Completing a transaction deducts its quantities and saves the record locally. Undo latest restores quantities. Reset discards all local progress and reloads bundled CSVs.
- CSV import appends entries and does not deduplicate; import only additional cards. It accepts TCGplayer-style Product Line, Product Name, TCG Market Price, Total Quantity/Add to Quantity and optional printing, set and condition columns.
- MTG sets and finishes are provisional where not explicitly given; check Notes and confirm against physical cards.
- Local storage is browser-specific. Clearing site data or using another browser/device can lose access to history. No account, sync, live repricing or transaction export in this MVP.
- Service worker caches the shell and CSVs after a successful online load. Images are optional and may not display offline. Verify offline operation before attending.

## Smoke-test checklist

1. First launch: 86 cards, $2,450.33 priced market, one unpriced Pokémon card.
2. Select two Nazgûl ($30), offer $21: effective payout 70%. Complete: two removed, $21 cash in history.
3. Undo: both copies available again.
4. Reload: selection and completed transactions persist.
5. Select Psyduck: completion blocked until a price is entered.
6. Try the same flow offline after the service worker has activated.
7. Import a CSV with commas in quoted card names and a blank Total Quantity, then verify count.
