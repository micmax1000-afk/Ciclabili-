# Ciclabile Italia 1.18.1 - correzione "Errore: fallito" nel caricamento piste

## Problema
Premendo "Piste" con la vista su una grande area (es. tutta Milano) compariva "Errore, riprova - zooma di piu" e poi "Errore: fallito".

## Cause
1. Il limite di area per caricare le piste era 2,2 gradi (centinaia di km): una richiesta enorme che i server Overpass non riescono a servire in tempo.
2. Dopo i primi insuccessi i 3 server venivano esclusi per 5 minuti e ai tentativi successivi l'app scriveva "fallito" **senza provarne nessuno**.
3. Il caricamento automatico, acceso di default dalla 1.17.1, moltiplicava le richieste pesanti.

## Correzioni
- Limite di area portato a circa 0,25 gradi (zoom 12 o più su un telefono). Oltre, l'app non chiama i server e dice di zoomare, ricordando che la mappa Ciclabile mostra già le piste.
- Un timeout non segna più il server come guasto; i veri errori lo escludono solo 2 minuti. Se sono tutti esclusi, l'app riprova comunque.
- Richiesta più leggera (`out geom qt`) e attesa client di 40 s contro i 25 s del server.
- Messaggi chiari: "zona troppo ricca o server lento: zooma di più" oppure "server occupato, riprova tra poco".
- Caricamento automatico di nuovo **spento** di default (si accende dalla scheda Piste ciclabili). La mappa scelta resta ricordata.

## Nota
Le piste che vedi colorate sulla mappa Ciclabile non dipendono da questo caricamento: arrivano dalle tessere della mappa. Il tasto Piste serve per toccarle e vedere i dettagli.
