# AltLanguage (Shape translator)

Translates English into a language of shapes, and shapes back into English. Built with Next.js (App Router) and TypeScript.

## Run it

Needs Node.js 18.18 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Layout

| Path | What it is |
| --- | --- |
| `lib/shapes.ts` | The alphabet: shape paths, colours, letter lookup and text helpers. Change the language here. |
| `components/Shape.tsx` | Draws one letter's shape (`Shape`), or the shape with its letter under it (`Glyph`). |
| `components/Translator.tsx` | Client wrapper that links the encoder and the decoder. |
| `components/Encoder.tsx` | English to shapes. |
| `components/Decoder.tsx` | Shapes to English keypad. |
| `components/AlphabetChart.tsx` | The A–Z chart. |
| `components/SiteHeader.tsx` | Header and navigation. |
| `app/page.tsx` | Home page (`/`), the translator. |
| `app/alphabet/page.tsx` | The alphabet page (`/alphabet`). |
| `legacy/shape-translator.html` | The original single-file version, kept for reference. |

## Adding a page

1. Create `app/<route>/page.tsx` that exports a default component, e.g. `app/quiz/page.tsx` for `/quiz`.
2. Add `{ href: "/quiz", label: "Quiz" }` to `NAV` in `components/SiteHeader.tsx`.

Reuse `Shape`, `Glyph` and the helpers in `lib/shapes.ts`, so every page uses the same alphabet.

## License

[MIT](LICENSE) © 2026 Mark Salvana
