# DPaste locale sources

This branch is the **working branch for translations**. It is a snapshot of the app's locale files, published so translators can work without access to the application source. Every PR here is validated automatically.

## Layout

```
i18n/locales/<locale>/<namespace>.json
```

Namespaces: `actions`, `ai`, `categories`, `clipboard`, `common`, `errors`, `featureCards`, `kb`, `menu`, `messages`, `onboarding`, `sampleData`, `search`, `settings`, `tray`.

Paths map 1:1 to `desktop/src/i18n/locales/` in the application source.

Two kinds of files behave differently:

- `menu.json` / `tray.json` / `categories.json` / `messages.json` are read by the native layer at runtime (tray menu, card context menu, filter menus, Windows notifications).
- `slint.json` is the wording table for the native panel. It is **flat** and keyed by the **English source string**, not by nested namespace keys. Missing entries fall back to English. It is optional — a language without it simply uses English in the panel.

## How the app picks strings

- `zh-CN` and `en-US` are complete and are the reference.
- Any other locale falls back to `en-US` for missing keys — never to Chinese — so a partially translated locale is safe to ship.
- `slint.json` falls back to English per missing key.
- Adding a **namespace** needs no code change at all: the build collects every JSON file it finds.
- Adding a **language** needs the folder plus one line of data (`common.json` → `languageName`, the language's own name, e.g. `"Русский"`). Nothing else in the app has to be touched.

## Contributing

1. Branch off `locales` (or fork this repo and target `locales`).
2. Edit `i18n/locales/<your-locale>/*.json`. Keep the key structure identical to `en-US`; only the values change.
3. Keep placeholders intact: `{{app}}`, `{activation}`, `{}`, `{n}` … Their order may change; their presence may not.
4. Open a PR against `locales`. CI runs `scripts/check-locales.mjs` and will report:
   - JSON syntax errors,
   - keys missing from / extra in your locale,
   - placeholder mismatches,
   - (in the source repo only) panel-table coverage and packaging checks.

   You can run the same check locally before pushing:
   ```bash
   node scripts/check-locales.mjs --dir i18n/locales
   ```
5. Partial files are fine. Untranslated keys fall back to English, so a half-finished namespace is still mergeable.

## Notes

- Do not translate brand names and technical tokens (`DPaste`, `JSON`, `SQL`, `HTML`, URLs, code samples).
- `slint.json` values are looked up by the exact English string used in the app; do not rename its keys.
- This branch contains no application code. Please only open translation PRs here.
