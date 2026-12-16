# gps-permissions

Plugin locale Capacitor che dichiara solo i permessi di posizione Android
(ACCESS_COARSE_LOCATION, ACCESS_FINE_LOCATION) nel suo AndroidManifest.xml.
Durante la build il manifest merger di Android li unisce a quello dell'app.

Serve perché il progetto android/ viene generato dal workflow (cap add android)
e non è nel repo: senza questo plugin l'app non dichiara i permessi e
@capacitor/geolocation fallisce con "Location permissions are not declared
in manifest". Non rimuoverlo finché il workflow non inserisce i permessi
nel manifest generato.
