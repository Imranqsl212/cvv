# Imran · Portfolio

[Read in English](https://imranqsl212.github.io/cvv/en.html) · [Читать на русском](https://imranqsl212.github.io/cvv/)

A bilingual résumé with direct links to source code, interactive demos, a research paper and a C++ contribution. The same pages print as one-page A4 résumés.

## Try the pixel experiment

Move the width slider from 9 to 11. At 9 pixels one build returns 6 and the other returns 7. At 11, both return 8. The two integer calculations illustrate the [ReverseMaxxing example](https://github.com/Imranqsl212/ReverseMaxxing#where-did-the-extra-pixel-come-from).

The page computes the example locally. It does not run native binaries or contact a server.

## Run and verify

Open either HTML file directly, or run a local server.

~~~sh
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Both [Russian](index.html) and [English](en.html) pages contain complete static content. [JavaScript](main.js) adds a keyboard-operated slider and a print shortcut. With scripts off, the initial calculation and all project links remain available. [Styles](styles.css) include small-screen and print layouts.

The optional browser tests use a locally installed Chromium browser and Playwright.

~~~sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/portfolio.cjs
~~~

The tests run offline at five viewport widths, exercise the two rounding cases and check navigation in each direction. Set BROWSER_PATH to use an existing Chromium-based browser.

Source Serif 4 is served locally under the [SIL Open Font License](fonts/OFL.txt). The Latin and Cyrillic files come from the Fontsource package at version 6.0.1.
