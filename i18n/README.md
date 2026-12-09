# DPaste locale sources

This branch is a read-only snapshot of the app's translation files, published so translators can work without access to the application source.

## Layout

```
i18n/locales/<locale>/<namespace>.json
```

Namespaces: `actions`, `ai`, `categories`, `clipboard`, `common`, `errors`, `featureCards`, `kb`, `menu`, `messages`, `onboarding`, `sampleData`, `search`, `settings`, `tray`.

Paths map 1:1 to `desktop/src/i18n/locales/` in the application source.

Two files are special:

- `ru-RU/slint.json` — the wording table for the native (Slint) panel. It is keyed by the **English source string**, not by nested namespace keys, and only `ru-RU` uses it (once Russian exists, the file can be copied for another language).
- `menu.json` / `tray.json` — read by the native layer at runtime (tray, card context menu, filter menus); the remaining namespaces are bundled into the Settings / plugin webview.

## How the app picks strings

- `zh-CN` and `en-US` are complete and are the reference.
- Any other locale falls back to `en-US` for missing keys — never to Chinese — so a partially translated locale is safe to ship.
- `slint.json` falls back to English per missing key, same idea.

## Contributing

1. Fork or branch from `locales`.
2. Edit `i18n/locales/<your-locale>/*.json`. Keep the key structure identical to `en-US`; only the values change. Partial files are fine — untranslated keys fall back to English.
3. Keep placeholders intact: `{{app}}`, `{activation}`, `{}`, `{n}`, and so on. Their order can change; their presence cannot.
4. Open a PR against the `locales` branch.
5. Adding a brand-new locale additionally needs the language name shown in the language selector — that is the only code-side change, and the maintainer can wire it up.

This branch contains no application code. Please only open translation PRs here.
