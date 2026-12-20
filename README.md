# Ciclabile Italia

App Capacitor per visualizzare le ciclabili in Italia.

## Icona dell'app

L'icona sorgente è `icon-512.png` (1254×1254).

Durante la build dell'APK il workflow GitHub Actions copia automaticamente il file in `assets/logo.png` e genera tutte le icone Android (e splash) con:

```bash
npx @capawesome/capacitor-assets generate --android --iconBackgroundColor "#168A45" --splashBackgroundColor "#168A45"
```

### Per generare le icone in locale

1. Copia l'icona:
   ```bash
   mkdir -p assets
   cp icon-512.png assets/logo.png
   ```
2. Genera:
   ```bash
   npx @capawesome/capacitor-assets generate --android --iconBackgroundColor "#168A45" --splashBackgroundColor "#168A45"
   ```
3. Sincronizza:
   ```bash
   npx cap sync android
   ```

Il colore di sfondo usato è il verde del tema (`#168A45`).

## Aggiornamenti automatici

L'app si aggiorna da sola dalle GitHub Releases: controllo ogni 12 ore,
notifica e installazione dall'app (plugin locale `plugins/app-updater`).
Serve un passo manuale una volta sola — incollare `docs/workflow-main.yml`
in `.github/workflows/main.yml` — e la prima APK con la nuova firma fissa
va installata disinstallando prima la vecchia. Dettagli in
[`docs/aggiornamenti.md`](docs/aggiornamenti.md).
