# Cipher

<img src="icons/icon-master.png" alt="Cipher logo" width="96">

> A Chrome extension that fixes text typed on the wrong keyboard layout — Persian to English and back, right inside text fields and chat boxes.

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-34A853)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![Version](https://img.shields.io/badge/version-2.0.0-blue)

![Cipher animated intro](docs/preview.gif)

## Overview

Typed Persian while the keyboard was set to English and got `sghl` instead
of the Persian word for "hello"? Or typed English while the keyboard was
set to Persian and got Persian-script gibberish instead of `hello`? Cipher
maps the text back by physical key to the language you meant. It does not
translate and does not change meaning; it only fixes the keyboard layout.

Cipher works in text fields and chat boxes on all sites (ChatGPT, Gemini,
Claude, DeepSeek, and any other site), runs fully offline, and
never sends your text anywhere. Supported layouts are Windows Persian
(Iran) `00000429` and English (US) `00000409`, based on the Windows KBDFA
map. German layouts are not supported in this version. Chrome desktop only.

## Features

- **Wrong-layout fix, per part, not whole text.** In a mixed sentence such
  as `sghl I am fine`, only the wrong-layout part is converted to Persian;
  the correct English part is left exactly as typed.
- **Auto-convert while typing.** When the wrong layout is detected
  confidently, the text is fixed in place after a short pause (toggleable).
  Ambiguous words are never changed silently.
- **Shortcut.** `Alt+Shift+K` converts the focused field instantly.
- **Floating button.** When a suggestion needs your choice, a "Fix text"
  button appears above the box. Click it to open the suggestion panel.
- **Per-row fixes.** Each row shows the original text, the corrected text,
  and a type label (wrong layout, half-space). "Apply" fixes only that row.
- **One smart algorithm everywhere.** Quick test, popup, options, the
  floating panel, auto-convert and the shortcut all run the exact same
  `smartConvert` engine: whole-text direction when confident, otherwise
  only confident per-segment fixes. "Whole text to Persian/English" force
  a raw whole-text layout map.
- **Choice when both sides make sense.** If a word is valid in both
  languages, the panel shows every option and picks none automatically.
- **Enter guard.** With "warn before send" on, pressing Enter (without
  Shift) while confident wrong-layout text is present stops the send and
  opens the panel. Click "Fix and send" to fix first, then send. Ambiguous,
  half-space, and digit-only items never block a send, and "Close" /
  "Keep as is" lets that exact text through on the next Enter.
- **Half-space (ZWNJ).** Standard Persian half-space patterns are fixed,
  for example a verb prefix or a plural suffix typed with a regular space
  is joined with a zero-width non-joiner instead.
- **Numbers and punctuation.** Converted together with a converted segment
  (for example `sghl 123?` becomes the Persian greeting followed by
  Persian digits and a Persian question mark), never on their own.
- **Persian letterforms.** Persian output uses the Persian forms of the
  letters kaf and yeh, not the Arabic forms.
- **No spelling correction.** Unknown words are left untouched. Version
  1.0.8 deliberately removed spelling suggestions, so a typo like `wrold`
  or `helo` is never "corrected" into a wrong word.
- **Fully local and hardened.** No fetch, no analytics, no remote service,
  no remote code, strict extension-page CSP, and the in-page UI lives in a
  closed Shadow DOM built with `textContent` only. Settings are validated
  against an allowlist and stored only with `chrome.storage.local` on this
  device, not Google sync. Password, email, phone, URL, number and other
  sensitive fields are never checked.
- **Aurora Glass UI.** Popup and options share the logo's design system:
  deep navy, violet→blue→teal aurora gradient, glass cards, bundled Vazir
  font, dark and light themes (plus automatic), Persian and English UI.
- **Live quick test.** The popup and options pages convert as you type,
  with smart / to-Persian / to-English modes, copy, clear and swap.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Platform | Chrome desktop extension, Manifest V3 |
| Language | Vanilla JavaScript, HTML, CSS (no build step) |
| Storage | `chrome.storage.local` (settings only, on-device) |
| Dictionaries | Small offline word lists (about 1,000 English and 450 Persian frequent words) |
| Font | Bundled Vazir (Thin/Light/Regular/Medium/Bold) |
| Tests | Node.js regression tests for the conversion logic |

## Getting Started

### Prerequisites

- Google Chrome on desktop (the extension is loaded in Developer mode).

### Installation

1. Clone this repo, or download it as a ZIP and unzip it into a folder.
   Important: do not delete or move that folder afterwards — Chrome reads
   the extension from there.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode** at the top right.
4. Click **Load unpacked** and pick the project folder.
5. The Cipher icon (keyboard keys with RTL/LTR swap arrows) should appear in the
   toolbar. If not, click the Extensions puzzle icon and pin it.

To update: pull the new version into the same folder, then click Refresh on
the extension in `chrome://extensions`.

Current version: **2.0.0** — full redesign: Aurora Glass dark/light UI,
popup + options, Persian/English interface, auto-convert while typing,
`Alt+Shift+K` shortcut, one shared smart algorithm everywhere, and
security hardening (closed Shadow DOM, strict CSP, settings allowlist,
sensitive fields excluded, no web-accessible resources).

### Run

There is no build step and no server. Once the extension is loaded, open
any site with a multiline chat box and start typing; the floating
"Fix text" button appears when wrong-layout text is detected. You can also
open the toolbar popup and use its test box.

## Project Structure

```text
manifest.json              Manifest V3, storage permission only, strict CSP
content.js                 Auto-convert, shortcut, Shadow-DOM panel, Enter guard
src/cipher.js              Layout map, ZWNJ, digits, smartConvert engine
src/dictionaries.js        Offline English / Persian word lists
src/settings.js            Settings defaults + allowlist validation
src/i18n.js                Persian / English interface strings
src/page.js                Shared popup/options logic
popup.html / options.html  Toolbar popup / full settings page
ui.css                     Aurora Glass design system (dark + light)
fonts.css / fonts/         Bundled Vazir font (Thin/Light/Regular/Medium/Bold)
icons/                     Extension icons (16/32/48/128, plus master)
_locales/                  Extension name/description (en/fa)
tests/test_cipher.js       Node regression tests
docs/preview.gif           Animated preview shown at the top of this README
TESTS.md                   Test coverage summary
CHANGES.md                 Change notes
```

## Usage

1. Type in any text field or chat box on any site.
2. Confident wrong-layout text is auto-converted after a short pause;
   `Alt+Shift+K` converts instantly. If a word is ambiguous, the floating
   "Fix text" button appears instead.
3. Click it, review the rows, and apply per row or smart-fix everything.
4. Sending: with the Enter guard on, pressing Enter while confident
   wrong-layout text is present opens the panel instead of sending; click
   "Fix and send" to fix first, then send. Note that every site's Send
   button is different and Enter interception is the main path — if you
   send by clicking the site's own Send button, the panel will not open,
   so click the floating "Fix text" button first, then send.

### Settings

Click the extension icon (popup), or in `chrome://extensions` click
**Details** then **Extension options**. All of these can be toggled:

- Enabled
- Auto-convert while typing
- Floating suggestion button
- Block wrong-layout text on Enter before sending
- Convert numbers too (Persian digits and Latin digits) — only together
  with a converted segment, not on their own
- Fix half-space (ZWNJ) for standard Persian prefix/suffix patterns
- Scope: all text fields, or chat/multiline boxes only (password, email,
  phone, URL, number and other sensitive fields are always excluded)
- UI language: Persian / English
- Theme: dark Aurora Glass / light Aurora Glass / automatic

### Keyboard layout map

The physical-key map follows the Windows Persian (Iran) layout: the top
letter row (`q w e r t y u i o p [ ] \`), home row (`a s d f g h j k l ; '`),
and bottom row (`z x c v b n m ,`) each map key-for-key to the Persian
letters on those keys, with shifted variants for the extra Persian letters
and punctuation. The full map lives in `src/cipher.js`.

### Tests

The conversion logic has a Node test suite (no browser needed):

```sh
node tests/test_cipher.js
```

It covers layout conversion in both directions, mixed text, ZWNJ pairs,
numbers, ambiguous words, and words that must stay unchanged — including
the explicit rule that spelling is never analysed. See
[TESTS.md](TESTS.md) for the full case list.

### Honest limitations

- The dictionaries are small and offline (about 1,000 English and 450
  Persian frequent words). Rare words, names, and technical terms that are
  not listed may appear as "likely" and are not applied by "Smart fix";
  click that row to apply it.
- A single pronounceable word with no other evidence cannot always be told
  apart from real English, so the floating button may not appear in that
  case; use the popup test box instead.
- Half-space is fixed only for standard patterns: verb prefixes and common
  suffixes. Joined possessives are deliberately not fixed, because they
  are written without a ZWNJ.
- A few characters are inherently ambiguous (for example the comma key,
  which exists in both layouts). Those are never guessed automatically.
- A word that makes sense in both languages is never converted
  automatically; you pick.
- In contenteditable boxes (like ChatGPT), the cursor may jump to the end
  after a fix. The text itself is not scrambled, but if the cursor was in
  the middle you will need to reposition it. In a textarea the cursor goes
  to the end of the fixed text.
- If a site keeps its chat box inside an unusual iframe or Shadow DOM, the
  button may not appear. In that case convert the text in the popup test
  box and paste it.
- Live testing in a browser on chat sites has not been done yet — after
  installing, try one wrong-layout test message in ChatGPT or Gemini and
  report the result, so a site-specific case can be fixed.

## Contributing

Issues and pull requests are welcome. Please keep changes layout-only (no
spelling correction or suggestions), keep everything fully offline, and run
`node tests/test_cipher.js` before submitting.

## License

No license file is included in this repository yet. All rights are reserved
by the author unless a license is added; please ask before reusing the code.
The bundled Vazir font remains under its own license.

## Author

Ali D. Shah ([@GoldenTitab](https://github.com/GoldenTitab))
