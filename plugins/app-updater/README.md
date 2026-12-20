# app-updater

Plugin Capacitor locale per il controllo aggiornamenti automatico di
Ciclabile Italia (stile web-launcher / Ascolta / Quaderno). Sta nel repo
come plugin perché `android/` è generato in CI a ogni build.

## Come funziona

- A ogni push su `main` il workflow pubblica una GitHub Release
  `v<versione>-b<versionCode>` con l'APK (`ciclabile-italia.apk`), dove
  `versionCode = 1000 + GITHUB_RUN_NUMBER`. Le note della release sono il
  messaggio del commit.
- L'app confronta il numero di build (`-bNNNN`) con il `versionCode`
  installato: se la release è più nuova propone l'aggiornamento.
  Bozze, prerelease e tag `-prova` sono esclusi.
- Controllo automatico ogni 12 ore (WorkManager, solo con connessione),
  con notifica una sola volta per build; toccandola si apre il controllo.
  Interruttore «Avvisami delle nuove versioni» nel menu dell'app.
- Dialogo con le note (Aggiorna / Più tardi), progresso del download,
  verifica che l'APK scaricato abbia la stessa firma dell'app installata,
  permesso «installa app sconosciute» chiesto con spiegazione, errori in
  italiano semplice e dialogo «Novità» una volta dopo l'aggiornamento.
- Permessi e FileProvider (cache `update/`) sono dichiarati nel manifest
  di questo plugin: nessuna modifica al progetto Android generato.

## Lato web

In `index.html` la sezione «Aggiornamenti» del menu usa
`Capacitor.Plugins.AppUpdater` (`getState`, `checkNow`, `setAutoCheck`);
sul sito (Pages) resta il controllo via fetch con link a GitHub.

## Test

`android/src/test/.../UpdateLogicTest.java`: logica pura (tag, scelta
della release, esclusioni). In CI gira con `./gradlew testDebugUnitTest`.
