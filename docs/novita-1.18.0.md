# Ciclabile Italia 1.18.0 - percorsi come Komoot

## Novità
- **Riepilogo sulla mappa prima di partire**: appena il percorso è calcolato compare una scheda con km, tempo, dislivello (↑ salita, ↓ discesa) e percentuale su pista ciclabile, con il tasto **▶ Avvia**.
- **Tipo di percorso**: **🛡️ Più sicuro** (preferisce piste e strade tranquille, è il predefinito) oppure **⚡ Più veloce**. Si sceglie nella scheda Percorso e si cambia al volo dalla scheda di riepilogo. La scelta viene ricordata.
- **Navigazione**: alla fine la scheda di riepilogo ricompare; durante la guida la mappa non viene più rimpicciolita a ogni ricalcolo.
- Il percorso lascia spazio sopra e sotto per non finire coperto dalle barre.

## Come funziona
- Il calcolo usa **BRouter** (brouter.de, servizio gratuito della comunità) con i profili "safety" e "fastbike": fornisce anche quota e tipo di strada.
- Se BRouter non risponde (o non copre la zona) l'app usa in automatico il servizio precedente: il percorso c'è, ma il riepilogo è semplificato (senza dislivello né % ciclabile) e lo dice.
- Le istruzioni di svolta dei percorsi BRouter sono ricavate dalla forma del tracciato: dicono "gira a destra tra 80 m" ma **non il nome della strada**. Con il servizio di ripiego i nomi restano.

## Limiti da conoscere
- BRouter è un servizio pubblico gratuito: può essere lento o fermo, e non ha garanzie di disponibilità.
- La percentuale su ciclabile conta piste (highway=cycleway), corsie e tratti segnalati "bici" in OpenStreetMap; dipende dalla qualità dei dati della zona.
- Il tempo è la stima di BRouter, non ancora tarata sul tuo ritmo.

## Test
Nuovo `test/route.test.js`: svolte su percorsi simulati, dislivello, percentuale ciclabile, lettura della risposta BRouter, formato del tempo.
