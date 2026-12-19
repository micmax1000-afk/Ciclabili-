# Ciclabile Italia 1.17.0 - interfaccia semplificata e correzioni

## Cosa cambia per chi usa l'app
- **Schermata principale pulita**: in alto menu ☰ e ricerca; a destra 🗺️ (tipo di mappa e colori) e 📍 (posizione); in basso solo 3 azioni grandi: **Piste**, **Percorso**, **Registra**.
- **Una sola barra in basso** (prima ce n'erano due sovrapposte: Home/Percorsi/Diario/Menu + Piste/Percorso/Registra).
- **Menu a lista**: 11 voci chiuse, se ne apre una alla volta. Prima erano ~14 schede tutte aperte in un menu lunghissimo.
- **Tipo di mappa e strati ora raggiungibili** (erano nascosti): scheda "Mappa e colori" o tasto 🗺️.
- Il tasto **Registra** cambia in **Ferma** (e pulsa) mentre registra.
- Durante la navigazione il banner sostituisce la barra in alto; contatore km/h e tasti si impilano senza coprirsi.
- Chilometri leggibili (`8,4 km` invece di `8400 m`) e superfici in italiano (asfalto, ghiaia, sterrata...).
- Tolti dal menu il pulsante "Test Milano" e il doppione "La mia posizione".

## Errori di funzionamento corretti
1. **Menu, schede e filtri non rispondevano**: i gestori dei pulsanti (Home/Percorsi/Diario/Menu, tessere rapide, schede richiudibili, filtro Piste/Ciclabili) erano finiti per errore dentro il pulsante "Elimina" delle segnalazioni, quindi si attivavano solo dopo aver cancellato una segnalazione.
2. **Server Overpass lento**: un timeout veniva scambiato per "Annullato" e l'app non provava il server successivo. Ora prova tutti e tre; "Annullato" resta solo per l'annullamento fatto dall'utente.
3. **Diario e Percorsi** vuoti all'avvio: ora si popolano subito.
4. Dopo "Annulla" la barra di caricamento restava a metà: ora si azzera.

## Correzioni grafiche
- Rifatto tutto il CSS in un solo blocco (prima 6 strati sovrapposti con `!important`).
- Eliminate le sovrapposizioni tra barra in basso, tasto 📍, zoom, scheda dettaglio, messaggi e contatore.
- Margini per barra di stato e tasti Android in un solo punto: variabili `--safe-top` e `--safe-bottom` all'inizio del CSS (minimo 24px, usano `env()` se il telefono lo fornisce).
- Il menu chiuso non è più raggiungibile da tastiera/screen reader e non proietta ombra sul bordo.
- Tasti e campi almeno 48px, campi di testo a 16px (niente zoom automatico).

## Test
`npm test` ora esegue anche `test/ui.test.js`: controlla che lo script sia valido, che ogni ID usato dal codice esista nella pagina, che non ci siano ID doppi e che i gestori del menu siano collegati all'avvio.
