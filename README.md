# KPMS — Demo pubblica
[LINK](https://pecoraroamal.github.io/KPMS-DEMO/)
Vetrina statica di KPMS, la mia app personale "all-in-one" per organizzare vita quotidiana e finanze: postit, promemoria, note, citazioni, calendario, attività con cronometro, allenamento (schede/esercizi/sessioni), obiettivi, pasti, conti, transazioni e investimenti.

Questa demo mostra **com'è fatta e cosa sa fare** l'app, senza backend e senza dati reali:

- Un record di esempio per ogni entità, scritto direttamente nel codice.
- Nessun salvataggio: i pulsanti "+ Aggiungi"/modifica aprono un form realistico, ma inviarlo mostra solo "Form finto, non fa nulla".
- Nessuna chiamata di rete, nessuna dipendenza esterna a runtime (icone incorporate come SVG, niente CDN).

## Stack

Un solo file HTML, un CSS (copia 1:1 del bundle compilato dell'app reale, così l'aspetto è identico), un JS minimale per navigazione tra sezioni, modali finti ed heatmap/grafici generati a partire da piccoli set di dati di esempio.

## Vedere la demo

Basta aprire `index.html` in un browser — nessun server richiesto, è tutto statico.

## Poster/copertine

I poster di film/serie/anime sono forniti dall'API di [TMDB](https://www.themoviedb.org/) e le copertine dei libri da [Open Library](https://openlibrary.org/) — attribuzione visibile anche nella pagina, sezione Opere. Questo prodotto usa l'API di TMDB ma non è approvato o certificato da TMDB.
