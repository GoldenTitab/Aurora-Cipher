# Regression tests — Cipher 2.0.0

The Node test suite (`node tests/test_cipher.js`) covers:

- Persian ↔ English keyboard-layout conversion, including mixed-language text.
- Ambiguous words remaining untouched until the user chooses.
- Persian half-space restoration for `می` / `نمی` prefixes and `ها` / `های` / `هایی` / `تر` / `ترین` / `ی` suffix patterns.
- Half-space and number settings toggles.
- Persian, Arabic-Indic, and English digit normalization in supported conversion contexts.
- No Persian or English spelling correction or spelling suggestions.
- `smartConvert` parity: the one shared algorithm used by quick test,
  popup, options, panel, auto-convert and shortcut.
- Settings allowlist sanitization (unknown keys/values rejected, legacy
  `strictChatOnly` migrated to `scope`).
- Persian/English i18n key parity.

These are logic tests under Node.js, not a claim of end-to-end testing in every website or browser editor.
