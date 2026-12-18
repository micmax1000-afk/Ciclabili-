# Aggiornamenti automatici (punti 4 e 5)

Stato: nell'app c'è il pulsante "Controlla aggiornamenti" che legge l'ultima release GitHub. Manca la parte CI, perché il workflow non è scrivibile da Muse: va incollato a mano una volta.

## Da fare una volta (utente)
1. In GitHub repo Ciclabili- > Settings > Secrets and variables > Actions: aggiungere il keystore di firma fisso (stesso usato per le altre app personali) come secret, come in web-launcher.
2. Sostituire `.github/workflows/main.yml` con la versione stile web-launcher: versionCode=1000+run_number, firma con keystore secret, creazione Release `v<versione>-b<versionCode>` con APK a ogni push su main.
3. Installare una volta a mano la prima APK della nuova firma (potrebbe chiedere disinstallazione: si perdono zone salvate).
4. Da lì il pulsante in app trova le nuove versioni; l'installazione diretta in app richiede in più un plugin locale di download/installazione, da aggiungere dopo aver verificato la prima release.
