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

Een push naar `main` met een wijziging in `site/` zet de site live op vps1
(`5.79.100.71`, webroot `/home/websites/markmeijerman`). Dat doet
`.github/workflows/deploy.yml`: uitchecken, `site/` met `rsync` naar de webroot,
daarna een rooktest op <https://markmeijerman.nl/>. Handmatig starten kan ook
(Actions → *Deploy site* → *Run workflow*).

De vier namen (markmeijerman.nl, www.markmeijerman.nl, markmeijerman.eu,
www.markmeijerman.eu) serveren dezelfde map. Apex is canoniek; www wordt
geserveerd, niet geredirect.

### Eenmalig instellen: vijf secrets

Zet deze in de repo onder *Settings → Secrets and variables → Actions → New
repository secret*. Ze staan nergens in de repo en zijn na het opslaan niet meer
uit te lezen.

| Secret | Voorbeeld | Wat het is |
| --- | --- | --- |
| `DEPLOY_HOST` | `5.79.100.71` | IP of hostnaam van vps1. Moet letterlijk in `DEPLOY_KNOWN_HOSTS` staan. |
| `DEPLOY_USER` | `deploy-markmeijerman` | De dedicated deploy-user op vps1. |
| `DEPLOY_PATH` | `/home/websites/markmeijerman` | De webroot van nginx. Zonder schuine streep aan het eind. |
| `DEPLOY_SSH_KEY` | *(hele private key)* | De volledige inhoud van `deploy_key`, inclusief de `-----BEGIN`- en `-----END`-regels. |
| `DEPLOY_KNOWN_HOSTS` | `5.79.100.71 ssh-ed25519 AAAA…` | De hostkey-regel van vps1, zodat de runner niet hoeft te vertrouwen op een eerste indruk. |

### Het sleutelpaar maken

Op je eigen machine, niet op de runner en niet in deze repo:

```sh
ssh-keygen -t ed25519 -C deploy-markmeijerman -f deploy_key
```

Dat geeft `deploy_key` (privé) en `deploy_key.pub` (publiek).

1. **Publieke sleutel** → de regel uit `deploy_key.pub` in
   `~/.ssh/authorized_keys` van de deploy-user op vps1. Die user heeft
   schrijfrecht op alleen `/home/websites/markmeijerman`.
2. **Privésleutel** → de volledige inhoud van `deploy_key` in het secret
   `DEPLOY_SSH_KEY`. Daarna `deploy_key` van je schijf halen (of in je
   wachtwoordmanager zetten). Hij hoort nooit in de repo, nooit in een bestand in
   deze map en nooit in een chatbericht.
3. **Hostkey** → `ssh-keyscan -H 5.79.100.71 > known_hosts` op je eigen machine,
   de inhoud in `DEPLOY_KNOWN_HOSTS`. De workflow doet zelf géén `ssh-keyscan`:
   een hostkey die je tijdens de deploy ophaalt, zegt niets.

De VPS-kant — deploy-user aanmaken, map aanmaken, rechten, `authorized_keys` —
hoort in de repo `vps1-provisioning` en bestaat daar nog niet. Tot die er is,
faalt de eerste run op de SSH-verbinding, niet op de workflow.

### Terugrollen

- **Snel terug naar een eerdere commit**: Actions → *Deploy site* → *Run
  workflow* met `ref` gevuld met de sha van de goede commit (of
  `gh workflow run deploy.yml --ref main -f ref=<sha>`). De workflow checkt die
  commit uit en zet de webroot terug zoals hij was.
- **Definitief**: `git revert <sha>` op `main` en pushen. Dan is de git-historie
  ook weer kloppend en deployt de gewone push.

Wat een deploy niet doet: nginx-config aanraken, `site/README.md` meezetten
(die wordt uitgesloten) en bestanden buiten `/home/websites/markmeijerman`
verwijderen.

## Vastgelegd

- KvK 72266244 staat in de footer; een btw-nummer is bewust weggelaten tot Mark
  het paraat heeft.
