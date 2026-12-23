import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const outDir = resolve(process.cwd(), '.output/public')
mkdirSync(outDir, { recursive: true })

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Daniel Saadia</title>
    <meta name="description" content="Daniel Saadia — Lead Software Engineer based in Paris. Building full-stack TypeScript software since 2015." />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="canonical" href="https://danilouli.github.io/en/" />
    <link rel="alternate" hreflang="en" href="https://danilouli.github.io/en/" />
    <link rel="alternate" hreflang="fr" href="https://danilouli.github.io/fr/" />
    <link rel="alternate" hreflang="x-default" href="https://danilouli.github.io/en/" />
    <meta http-equiv="refresh" content="0;url=/en/" />
    <script>
      (function () {
        var target = 'en';
        try {
          var saved = localStorage.getItem('preferred-locale');
          if (saved === 'fr' || saved === 'en') {
            target = saved;
          } else {
            var langs = navigator.languages && navigator.languages.length
              ? navigator.languages
              : [navigator.language || 'en'];
            for (var i = 0; i < langs.length; i++) {
              var lang = String(langs[i] || '').toLowerCase();
              if (lang.indexOf('fr') === 0) {
                target = 'fr';
                break;
              }
              if (lang.indexOf('en') === 0) {
                target = 'en';
                break;
              }
            }
          }
        } catch (e) {}
        window.location.replace('/' + target + '/');
      })();
    </script>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #fbfcfd;
        color: #161c24;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 15px;
      }
      a { color: #1d4ed8; text-decoration: none; margin: 0 0.5rem; }
      a:hover { text-decoration: underline; }
    </style>
  </head>
  <body>
    <noscript>
      <a href="/en/">English</a>
      <a href="/fr/">Français</a>
    </noscript>
  </body>
</html>
`

writeFileSync(resolve(outDir, 'index.html'), html, 'utf8')
console.log('Wrote root locale redirect:', resolve(outDir, 'index.html'))
