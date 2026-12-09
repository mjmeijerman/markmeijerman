# markmeijerman

Persoonlijke site van Mark Meijerman: `site/index.html` + `site/style.css`.

Zie [site/README.md](site/README.md) voor serveren, deployen en de vijf GitHub
secrets die daarvoor eenmalig gezet moeten worden.

```sh
cd site && python3 -m http.server 3400
```

Een push naar `main` met een wijziging in `site/` zet de site live op vps1
(`.github/workflows/deploy.yml`).
