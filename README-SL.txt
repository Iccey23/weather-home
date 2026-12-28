WEATHER HOME – DRULOVKA, KRANJ

Vsebina:
- index.html: uporabniški vmesnik
- app.js: vremenski podatki in radar
- manifest.webmanifest: nastavitve namestitve kot PWA
- sw.js: osnovni service worker
- icon.svg: ikona

OBJAVA NA GITHUB PAGES
1. Razširite ZIP.
2. Vse datoteke naložite v korensko mapo repozitorija GitHub.
3. V repozitoriju odprite Settings > Pages.
4. Pri Build and deployment izberite Deploy from a branch.
5. Izberite vejo main in mapo /(root), nato Save.
6. Ko je objava končana, odprite https://iccey23.github.io/weather-home/

NAMESTITEV NA SAMSUNG
V Chromu odprite objavljeno stran, pritisnite meni ⋮ in izberite
»Dodaj na začetni zaslon« oziroma »Namesti aplikacijo«.

OPOMBE
Lokacija Drulovke je približna (46.252, 14.342).
Vremenska napoved uporablja Open-Meteo; radar uporablja RainViewer.
Radar prikazuje pretekle posnetke, ne zagotavlja napovedi padavin 15 minut vnaprej.
Ta začetna različica ne pošilja zanesljivih potisnih obvestil, ko je aplikacija zaprta.
Za to je potrebna dodatna strežniška storitev in Web Push konfiguracija.