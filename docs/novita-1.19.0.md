# Ciclabile Italia 1.19.0 - ispirata a Mapy, Komoot e Ride with GPS

## Novità
- **Profilo altimetrico** nella scheda di riepilogo del percorso: grafico della salita e della discesa, con quota minima e massima. Compare quando il percorso è calcolato con BRouter (il servizio di ripiego non fornisce le quote).
- **🆘 Emergenza** (menu): tasto per chiamare il 112 (apre il telefono con il numero già scritto: la chiamata la avvii tu), posizione GPS con coordinate e indirizzo approssimativo, tasti Condividi e Copia con testo e link alla mappa. Se il GPS non risponde mostra l'ultima posizione nota e lo dice.
- **Selettore mappa con anteprime rotonde** (Ciclabile, Rilievo, Standard, Satellite), come Mapy.
- **Nuova mappa "Rilievo"** (OpenTopoMap: curve di livello e montagne).
- **Ombreggiatura dei rilievi** attivabile sopra le mappe (Waymarked Trails).
- **Legenda** della mappa Ciclabile (link alla legenda ufficiale CyclOSM).
- **Scala in km** sulla mappa.
- **Schermo acceso**: nuova impostazione in ⚙️ Altro: *acceso durante GPS, navigazione e registrazione* (predefinita), *sempre acceso mentre l'app è aperta*, oppure *spegnimento normale*. Il blocco dello schermo esisteva già solo con il tasto 📍; ora segue anche navigazione e registrazione e si può scegliere.

## Limiti da conoscere
- Rilievo e ombreggiatura usano server gratuiti di terzi (OpenTopoMap, Waymarked Trails): possono essere lenti o fermi, e non c'è modo di sapere in anticipo quanto saranno veloci.
- Il blocco schermo usa la funzione "Wake Lock" del WebView: dipende dalla versione di Android System WebView del telefono. Se lo schermo si spegne comunque in navigazione, serve un plugin nativo (si può aggiungere).
- Il GPS in emergenza può sbagliare di alcuni metri: la precisione è indicata accanto alle coordinate.
- L'indirizzo in emergenza richiede internet (Nominatim); senza connessione restano le coordinate.

## Test
Nuovo `test/extras.test.js`: profilo altimetrico (salita, percorso piatto, dati mancanti) e testo di emergenza.
