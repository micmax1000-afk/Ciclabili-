# Aggiornamenti automatici

L'app si aggiorna da sola dalle GitHub Releases (stile web-launcher):
a ogni push su `main` il workflow pubblica una release
`v<versione>-b<versionCode>` con l'APK, dove
`versionCode = 1000 + GITHUB_RUN_NUMBER`. L'app confronta il numero di
build con quello installato e, se c'è una versione più nuova, avvisa
(notifica ogni 12 ore al massimo, una volta per build) e propone
l'aggiornamento dal menu → «Aggiornamenti» → «Controlla aggiornamenti».
Il codice nativo sta nel plugin locale `plugins/app-updater` (perché
`android/` è generato in CI); vedi il suo README.

## Passo manuale (una volta sola)

Il connettore GitHub non può scrivere in `.github/workflows`, quindi il
workflow va incollato a mano una volta:

1. Apri `docs/workflow-main.yml` in questo repo e copia tutto il contenuto.
2. Su GitHub: repo **Ciclabili-** → `.github/workflows/main.yml` →
   matita (modifica) → seleziona tutto e incolla → commit su `main`.
3. Quel push fa partire la build: al termine trovi la prima release
   `v1.20.0-b<numero>` con `ciclabile-italia.apk`.

Da lì in poi non serve più toccare il workflow: ogni push su `main`
pubblica la nuova versione e l'app la propone da sola. Sulle pull
request il workflow compila e fa i test, senza pubblicare release.

## Prima installazione con la nuova firma

Finora ogni build CI era firmata con una chiave casuale; da ora la firma
è fissa (`resources/signing/ciclabili-debug.keystore.b64`, decodificata
dal workflow in `~/.android/debug.keystore`). Per questo la **prima**
APK con la nuova firma non si installa sopra quella vecchia:

1. Se ti servono, salva prima i GPX dei percorsi e del diario
   (disinstallando si perdono zone offline e diario sul telefono).
2. Disinstalla la vecchia Ciclabile Italia.
3. Installa `ciclabile-italia.apk` dalla prima release.
4. Concedi, quando l'app lo chiede, il permesso di installare app
   sconosciute e le notifiche: servono per gli aggiornamenti successivi,
   che da lì in poi arrivano da soli senza disinstallare.

## Note

- Le note di ogni release sono il messaggio del commit: scrivilo in
  italiano semplice, è quello che l'utente legge nel dialogo
  «Nuova versione» e in «Novità» dopo l'aggiornamento.
- Bozze, prerelease e tag con `-prova` non vengono mai proposti.
- L'interruttore «Avvisami delle nuove versioni» nel menu spegne il
  controllo automatico; «Controlla aggiornamenti» funziona sempre.
- Sul sito (GitHub Pages) il pulsante resta un controllo con link alla
  release: l'installazione diretta è solo nell'app Android.
