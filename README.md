# DrumPX

App per bambini per fare pratica con la batteria elettronica, da telefono o computer. In italiano, senza account e senza server.

- 10 esercizi e 12 canzoni famose di pubblico dominio, in cinque tappe che si aprono con le stelle
- partitura che scorre, a corsie colorate o su spartito semplificato, con conta "1 e 2 e"
- 16 canzoni pop italiane e straniere con velocità e ritmo semplificato: la musica la porta chi suona, l'app non contiene registrazioni, melodie o testi
- 23 ritmi suonati da batteristi veri, da ascoltare e imparare
- velocità dal 50 al 130%, quattro livelli di difficoltà, parti da ripetere
- come si suona: guarda e suona, microfono sui pad (controlla il tempo), microfono davanti alla cassa della batteria (riconosce i pezzi dopo averne imparato i suoni), cavo USB MIDI (Android e computer con Chrome; su iPhone solo con un browser che supporta Web MIDI), tocco
- canzoni proprie, anche tante insieme da uno zip aperto sul telefono: una base MIDI (.mid, .kar) viene suonata dal telefono e la sua traccia di batteria diventa la partitura; un file audio o una registrazione dal microfono vengono analizzati sul telefono (velocità, battiti, cassa e rullante) e trasformati in sette prove; con YouTube la base suona nel lettore di YouTube dentro l'app (niente viene scaricato): il battito lo trova il telefono ascoltando dal microfono, oppure si segna con il dito. Le canzoni pop hanno già pronti i link a basi karaoke

Le canzoni importate restano sul dispositivo. Le melodie incluse sono tradizionali o classiche. Font Bowlby One e Rubik, licenza OFL.

Si apre con `index.html`; su GitHub Pages: Settings, Pages, Deploy from a branch, main, / (root).

## Crediti

I ritmi in `js/ritmi.js` vengono dal [Groove MIDI Dataset](https://magenta.tensorflow.org/datasets/groove) di Google LLC (J. Gillick, A. Roberts, J. Engel, D. Eck, D. Bamman, *Learning to Groove with Inverse Sequence Transformations*, ICML 2019), con licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it). Modifiche: quattro battute per brano, partitura semplificata agli ottavi, nomi assegnati per l'app.
