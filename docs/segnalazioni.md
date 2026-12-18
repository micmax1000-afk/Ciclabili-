# Segnalazioni problemi sulle piste

Stato attuale (1.12.0): **nessun backend configurato**. Verificato nel repository: non ci sono endpoint propri, chiavi API, Firebase/Supabase o servizi di invio. Gli unici servizi esterni sono in lettura: tile OpenStreetMap, Overpass, Nominatim, OSRM.

Per questo l'app salva le segnalazioni solo sul telefono (`localStorage`, chiave `ciclabili_reports_v1`) e permette all'utente di condividerle manualmente. Nessun dato viene inviato automaticamente.

## Cosa serve per attivare l'invio reale

1. Un endpoint HTTPS proprio (es. Cloudflare Worker, server personale) che accetti `POST` JSON: `{type, text, lat, lon, when, appVersion}`.
2. Protezione anti-spam: rate limit, controllo dimensione, eventuale token pubblico limitato (mai chiavi segrete nell'app).
3. Dove leggere le segnalazioni: database o anche solo una tabella/email di notifica, con moderazione prima di qualsiasi pubblicazione.
4. Informativa privacy aggiornata: la posizione è un dato personale, va dichiarato perché viene raccolta e per quanto tempo resta.
5. Consenso esplicito nell'app prima dell'invio, con pulsante distinto da "Salva sul telefono".

Alternative senza backend proprio, da valutare e autorizzare esplicitamente:
- Note OpenStreetMap: richiedono un account OSM e le segnalazioni diventano pubbliche sulla mappa.
- Issue GitHub precompilata: pubblica, richiede account GitHub dell'utente.
