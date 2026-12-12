# Tracker Spese 💰

Tracker Spese è una web app personale per registrare e consultare entrate e uscite. È realizzata con HTML, CSS e JavaScript Vanilla, senza framework.

## Funzionalità

### Entrate

- Aggiunta, modifica ed eliminazione delle entrate.
- Salvataggio nel LocalStorage.
- Filtro per mese e ricerca per descrizione.
- Reset dei filtri.
- Totale aggiornato in base ai filtri.
- Messaggio quando la ricerca non restituisce risultati.

### Spese

- Aggiunta, modifica ed eliminazione delle spese.
- Salvataggio nel LocalStorage.
- Filtro per anno, categoria e mese.
- Reset dei filtri.
- Totale aggiornato in base ai filtri selezionati.
- Messaggio quando i filtri non restituiscono risultati.
- Storico con altezza limitata e scorrimento interno.

Le categorie definite per il menu sono:

- Cibo
- Trasporti
- Svago
- Altro
- Diesel
- AS Roma
- Amazon
- Manga
- Figure
- Viaggi
- Vestiti

Le categorie sono definite nei menu di `index.html`. Quando si aggiunge una categoria, occorre inserirla sia nel menu del modulo sia nel filtro e aggiornare la palette dei colori del grafico in `js/chart.js`.

### Riepiloghi e budget

- Riepilogo generale di entrate, uscite e saldo disponibile.
- Budget mensile con selezione del mese.
- Calcolo delle spese del mese e del budget residuo.
- Barra di avanzamento, percentuale utilizzata e avviso di superamento.

### Grafici

- Grafico a torta delle spese per categoria, aggiornato in base all’anno e ai filtri selezionati.
- Grafico annuale comparativo di entrate e uscite, suddiviso per mese.
- Selettore dinamico dell’anno.
- Riepilogo annuale di entrate, uscite e saldo.

### Interfaccia responsive

- Su schermi larghi, i widget sono disposti su due colonne.
- Su tablet, i widget passano a una colonna.
- Su telefono, l’app mostra una schermata alla volta con una barra di navigazione inferiore:
  - Home
  - Entrate
  - Spese
  - Andamento
- I grafici vengono ridimensionati quando si apre la relativa schermata.

## Tecnologie utilizzate

- HTML5
- CSS3
- JavaScript Vanilla
- LocalStorage API
- Chart.js

Chart.js viene caricato tramite CDN. Non sono richiesti framework o installazioni con npm.

## Struttura del progetto

```text
Tracker Spese/
│
├── index.html
├── style.css
│
└── js/
    ├── storage.js
    ├── summary.js
    ├── expenses.js
    ├── incomes.js
    ├── budget.js
    ├── chart.js
    └── script.js
```

### Responsabilità dei file

| File | Responsabilità |
|---|---|
| `index.html` | Struttura dell’app, menu e navigazione mobile |
| `style.css` | Stili, griglia desktop e layout responsive |
| `storage.js` | Caricamento e salvataggio dei dati nel LocalStorage |
| `summary.js` | Totali, riepiloghi e calcoli finanziari |
| `expenses.js` | Gestione, visualizzazione e filtri delle spese |
| `incomes.js` | Gestione, visualizzazione e filtri delle entrate |
| `budget.js` | Budget mensile |
| `chart.js` | Grafico a torta e grafico annuale |
| `script.js` | Inizializzazione e collegamento degli eventi |

Gli script JavaScript vengono caricati in `index.html` in questo ordine:

```html
<script src="js/storage.js"></script>
<script src="js/summary.js"></script>
<script src="js/expenses.js"></script>
<script src="js/incomes.js"></script>
<script src="js/budget.js"></script>
<script src="js/chart.js"></script>
<script src="js/script.js"></script>
```

Chart.js viene caricato prima degli script dell’applicazione tramite CDN.

## Avvio

1. Aprire il progetto con un server locale, ad esempio Live Server, oppure aprire `index.html` nel browser.
2. Per visualizzare i grafici è necessaria una connessione internet, perché Chart.js viene caricato tramite CDN.

I dati salvati nel LocalStorage restano associati al browser e all’indirizzo utilizzato per aprire l’app.

## Stato del progetto

Le funzionalità principali e la navigazione responsive sono state provate manualmente. Il progetto non include attualmente test automatici, un backend o sincronizzazione dei dati tra browser.

## Autore

Federico Nobili