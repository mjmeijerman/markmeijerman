# markmeijerman.nl

Eén statische pagina, geen build, geen frameworks, geen externe requests.
Twee bestanden doen het werk: `index.html` en `style.css`.

## Lokaal bekijken

```sh
cd site
python3 -m http.server 3400
```

Open <http://localhost:3400/>. `index.html` werkt ook als je hem direct opent
(`file://`): alle paden zijn relatief.

## Aanpassen

- **E-mailadres**: staat op één plek in `index.html` (in de `href` en in de
  zichtbare tekst). Wijzig je het, doe dat daar.
- **Kleuren en maatvoering**: de tokens staan bovenaan `style.css` (`:root`).
- **Projecten**: de lijst in `<section id="werk">` — elk kaartje is één `<li>`.

## Deployen

Zet de inhoud van deze map neer zoals `escape.markmeijerman.eu` dat doet
(statische root in de bestaande nginx-config) en wijs de vhost naar die map;
de serverconfig zelf hoeft niet te veranderen.

## Vastgelegd

- KvK 72266244 staat in de footer; een btw-nummer is bewust weggelaten tot Mark
  het paraat heeft.
