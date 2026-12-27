# Imran

[Portfolio in English](https://imranqsl212.github.io/cvv/en.html) · [На русском](https://imranqsl212.github.io/cvv/) · [English PDF](Imran-EN.pdf) · [PDF на русском](Imran-RU.pdf)

![The portfolio cover with a sunset over a mesh of mountain ridges](assets/share-en.jpg)

This is my bilingual software engineering and cybersecurity portfolio. I compete with [Bishkek Bureau of Binary Bandits](https://ctftime.org/team/431075). In the [2026 CTFtime season](https://ctftime.org/stats/2026/KG), B4 reached 17th worldwide and 1st in Kyrgyzstan.

## Where did the extra pixel come from?

In the [interactive example](https://imranqsl212.github.io/cvv/en.html#experiment), move the width slider from 9 to 11. At 9 pixels one build returns 6 and the other returns 7. At 11, both return 8. The [ReverseMaxxing example](https://github.com/Imranqsl212/ReverseMaxxing#where-did-the-extra-pixel-come-from) explains the two integer calculations.

The page computes the values locally. No binaries, server or account are required.

## Run locally

Open [index.html](index.html) or [en.html](en.html) directly, or start a local server.

~~~sh
python3 -m http.server 8000 --bind 127.0.0.1
~~~

Both files contain the full résumé. [main.js](main.js) adds the menu, print shortcut, slider and an entrance for the ranking figures. Without JavaScript the initial calculation, résumé downloads and external links are available. The landscape is rendered ahead of time and sized for the screen using WebP sources. Fonts, icons and images load from this repository.

## Verify and export

The optional tests use Playwright. Set BROWSER_PATH to a local Chromium executable to skip installing a browser.

~~~sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/export.cjs
node tests/portfolio.cjs
~~~

After editing the content, run the export script to refresh the two PDFs. It checks that each résumé fits on one A4 page using [print.css](print.css). The offline tests check both languages at seven widths from 320 to 1440 pixels. They cover local anchors, team standings, PDF links, fonts, navigation, the keyboard and rounding behavior.

## Credits

The two fonts are [Geist](fonts/LICENSE-geist.txt) and [Geist Mono](fonts/LICENSE-geist-mono.txt) from Fontsource under the SIL Open Font License. The GitHub mark comes from [Devicon](https://github.com/devicons/devicon) under the [MIT license](assets/devicon-LICENSE.txt). The illustrated landscape and B4 pennant were created for this site.
