// KPMS — demo pubblica statica. Nessuna chiamata di rete, nessun salvataggio:
// tutte le funzioni qui sotto manipolano solo il DOM della pagina.

// --- Icone incorporate (FontAwesome Free 6.5.2, licenza CC BY 4.0, path
// scaricati da @fortawesome/fontawesome-free) — niente CDN esterna: prima
// le icone dipendevano da cdnjs.cloudflare.com e non comparivano se quella
// rete non era raggiungibile (rete/browser dell'utente, blocchi, offline).
// index.html continua a scrivere <i class="fa-solid fa-house">: inizializzaIcone()
// le sostituisce con SVG inline al caricamento della pagina.
var ICONE = {
  'bullseye': { viewBox: '0 0 512 512', path: 'M448 256A192 192 0 1 0 64 256a192 192 0 1 0 384 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm256 80a80 80 0 1 0 0-160 80 80 0 1 0 0 160zm0-224a144 144 0 1 1 0 288 144 144 0 1 1 0-288zM224 256a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z' },
  'calendar-check': { viewBox: '0 0 448 512', path: 'M128 0c17.7 0 32 14.3 32 32V64H288V32c0-17.7 14.3-32 32-32s32 14.3 32 32V64h48c26.5 0 48 21.5 48 48v48H0V112C0 85.5 21.5 64 48 64H96V32c0-17.7 14.3-32 32-32zM0 192H448V464c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V192zM329 305c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-95 95-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l64 64c9.4 9.4 24.6 9.4 33.9 0L329 305z' },
  'calendar-days': { viewBox: '0 0 448 512', path: 'M128 0c17.7 0 32 14.3 32 32V64H288V32c0-17.7 14.3-32 32-32s32 14.3 32 32V64h48c26.5 0 48 21.5 48 48v48H0V112C0 85.5 21.5 64 48 64H96V32c0-17.7 14.3-32 32-32zM0 192H448V464c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V192zm64 80v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V272c0-8.8-7.2-16-16-16H80c-8.8 0-16 7.2-16 16zm128 0v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V272c0-8.8-7.2-16-16-16H208c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V272c0-8.8-7.2-16-16-16H336zM64 400v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V400c0-8.8-7.2-16-16-16H80c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V400c0-8.8-7.2-16-16-16H208zm112 16v32c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16V400c0-8.8-7.2-16-16-16H336c-8.8 0-16 7.2-16 16z' },
  'chevron-down': { viewBox: '0 0 512 512', path: 'M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z' },
  'chevron-left': { viewBox: '0 0 320 512', path: 'M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z' },
  'chevron-right': { viewBox: '0 0 320 512', path: 'M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z' },
  'clapperboard': { viewBox: '0 0 512 512', path: 'M448 32H361.9l-1 1-127 127h92.1l1-1L453.8 32.3c-1.9-.2-3.8-.3-5.8-.3zm64 128V96c0-15.1-5.3-29.1-14-40l-104 104H512zM294.1 32H201.9l-1 1L73.9 160h92.1l1-1 127-127zM64 32C28.7 32 0 60.7 0 96v64H6.1l1-1 127-127H64zM512 192H0V416c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V192z' },
  'clock-rotate-left': { viewBox: '0 0 512 512', path: 'M75 75L41 41C25.9 25.9 0 36.6 0 57.9V168c0 13.3 10.7 24 24 24H134.1c21.4 0 32.1-25.9 17-41l-30.8-30.8C155 85.5 203 64 256 64c106 0 192 86 192 192s-86 192-192 192c-40.8 0-78.6-12.7-109.7-34.4c-14.5-10.1-34.4-6.6-44.6 7.9s-6.6 34.4 7.9 44.6C151.2 495 201.7 512 256 512c141.4 0 256-114.6 256-256S397.4 0 256 0C185.3 0 121.3 28.7 75 75zm181 53c-13.3 0-24 10.7-24 24V256c0 6.4 2.5 12.5 7 17l72 72c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-65-65V152c0-13.3-10.7-24-24-24z' },
  'dumbbell': { viewBox: '0 0 640 512', path: 'M96 64c0-17.7 14.3-32 32-32h32c17.7 0 32 14.3 32 32V224v64V448c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32V384H64c-17.7 0-32-14.3-32-32V288c-17.7 0-32-14.3-32-32s14.3-32 32-32V160c0-17.7 14.3-32 32-32H96V64zm448 0v64h32c17.7 0 32 14.3 32 32v64c17.7 0 32 14.3 32 32s-14.3 32-32 32v64c0 17.7-14.3 32-32 32H544v64c0 17.7-14.3 32-32 32H480c-17.7 0-32-14.3-32-32V288 224 64c0-17.7 14.3-32 32-32h32c17.7 0 32 14.3 32 32zM416 224v64H224V224H416z' },
  'folder-open': { viewBox: '0 0 576 512', path: 'M88.7 223.8L0 375.8V96C0 60.7 28.7 32 64 32H181.5c17 0 33.3 6.7 45.3 18.7l26.5 26.5c12 12 28.3 18.7 45.3 18.7H416c35.3 0 64 28.7 64 64v32H144c-22.8 0-43.8 12.1-55.3 31.8zm27.6 16.1C122.1 230 132.6 224 144 224H544c11.5 0 22 6.1 27.7 16.1s5.7 22.2-.1 32.1l-112 192C453.9 474 443.4 480 432 480H32c-11.5 0-22-6.1-27.7-16.1s-5.7-22.2 .1-32.1l112-192z' },
  'house': { viewBox: '0 0 576 512', path: 'M575.8 255.5c0 18-15 32.1-32 32.1h-32l.7 160.2c0 2.7-.2 5.4-.5 8.1V472c0 22.1-17.9 40-40 40H456c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1H416 392c-22.1 0-40-17.9-40-40V448 384c0-17.7-14.3-32-32-32H256c-17.7 0-32 14.3-32 32v64 24c0 22.1-17.9 40-40 40H160 128.1c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2H104c-22.1 0-40-17.9-40-40V360c0-.9 0-1.9 .1-2.8V287.6H32c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z' },
  'lock': { viewBox: '0 0 448 512', path: 'M144 144v48H304V144c0-44.2-35.8-80-80-80s-80 35.8-80 80zM80 192V144C80 64.5 144.5 0 224 0s144 64.5 144 144v48h16c35.3 0 64 28.7 64 64V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V256c0-35.3 28.7-64 64-64H80z' },
  'pen': { viewBox: '0 0 512 512', path: 'M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z' },
  'play': { viewBox: '0 0 384 512', path: 'M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z' },
  'plus': { viewBox: '0 0 448 512', path: 'M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32V224H48c-17.7 0-32 14.3-32 32s14.3 32 32 32H192V432c0 17.7 14.3 32 32 32s32-14.3 32-32V288H400c17.7 0 32-14.3 32-32s-14.3-32-32-32H256V80z' },
  'stopwatch': { viewBox: '0 0 448 512', path: 'M176 0c-17.7 0-32 14.3-32 32s14.3 32 32 32h16V98.4C92.3 113.8 16 200 16 304c0 114.9 93.1 208 208 208s208-93.1 208-208c0-41.8-12.3-80.7-33.5-113.2l24.1-24.1c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L355.7 143c-28.1-23-62.2-38.8-99.7-44.6V64h16c17.7 0 32-14.3 32-32s-14.3-32-32-32H224 176zm72 192V320c0 13.3-10.7 24-24 24s-24-10.7-24-24V192c0-13.3 10.7-24 24-24s24 10.7 24 24z' },
  'trash': { viewBox: '0 0 448 512', path: 'M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z' },
  'utensils': { viewBox: '0 0 448 512', path: 'M416 0C400 0 288 32 288 176V288c0 35.3 28.7 64 64 64h32V480c0 17.7 14.3 32 32 32s32-14.3 32-32V352 240 32c0-17.7-14.3-32-32-32zM64 16C64 7.8 57.9 1 49.7 .1S34.2 4.6 32.4 12.5L2.1 148.8C.7 155.1 0 161.5 0 167.9c0 45.9 35.1 83.6 80 87.7V480c0 17.7 14.3 32 32 32s32-14.3 32-32V255.6c44.9-4.1 80-41.8 80-87.7c0-6.4-.7-12.8-2.1-19.1L191.6 12.5c-1.8-8-9.3-13.3-17.4-12.4S160 7.8 160 16V150.2c0 5.4-4.4 9.8-9.8 9.8c-5.1 0-9.3-3.9-9.8-9L127.9 14.6C127.2 6.3 120.3 0 112 0s-15.2 6.3-15.9 14.6L83.7 151c-.5 5.1-4.7 9-9.8 9c-5.4 0-9.8-4.4-9.8-9.8V16zm48.3 152l-.3 0-.3 0 .3-.7 .3 .7z' },
  'wallet': { viewBox: '0 0 512 512', path: 'M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V192c0-35.3-28.7-64-64-64H80c-8.8 0-16-7.2-16-16s7.2-16 16-16H448c17.7 0 32-14.3 32-32s-14.3-32-32-32H64zM416 272a32 32 0 1 1 0 64 32 32 0 1 1 0-64z' },
}

function inizializzaIcone() {
  document.querySelectorAll('i[class*="fa-"]').forEach(function (el) {
    var classi = el.className.split(/\s+/)
    var nome = null
    for (var i = 0; i < classi.length; i++) {
      if (classi[i].indexOf('fa-') === 0 && classi[i] !== 'fa-solid') {
        nome = classi[i].slice(3)
        break
      }
    }
    var def = nome && ICONE[nome]
    if (!def) return
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('viewBox', def.viewBox)
    svg.setAttribute('aria-hidden', 'true')
    svg.setAttribute('focusable', 'false')
    if (el.className) svg.setAttribute('class', el.className)
    var stile = 'width:1em;height:1em;display:inline-block;vertical-align:-0.125em;fill:currentColor'
    var stileOriginale = el.getAttribute('style')
    svg.setAttribute('style', stileOriginale ? stile + ';' + stileOriginale : stile)
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path.setAttribute('d', def.path)
    svg.appendChild(path)
    el.replaceWith(svg)
  })
}

// --- Navigazione sezioni/sotto-schede (stesso pattern visivo dell'app reale:
// kpms-sidebar__voce--attiva / kpms-tab--attiva, un solo blocco visibile alla
// volta tramite la classe kpms-vista--nascosta) ---------------------------

function mostraSezione(id) {
  document.querySelectorAll('.kpms-sezione').forEach(function (el) {
    el.classList.add('kpms-vista--nascosta')
  })
  document.getElementById(id).classList.remove('kpms-vista--nascosta')

  document.querySelectorAll('.kpms-sidebar__voce').forEach(function (el) {
    el.classList.remove('kpms-sidebar__voce--attiva')
  })
  var voce = document.querySelector('[data-sezione="' + id + '"]')
  if (voce) voce.classList.add('kpms-sidebar__voce--attiva')
}

function mostraSottoscheda(gruppo, id) {
  document.querySelectorAll('.kpms-sottoscheda[data-gruppo="' + gruppo + '"]').forEach(function (el) {
    el.classList.add('kpms-vista--nascosta')
  })
  document.getElementById(id).classList.remove('kpms-vista--nascosta')

  document.querySelectorAll('.kpms-tab[data-gruppo="' + gruppo + '"]').forEach(function (el) {
    el.classList.remove('kpms-tab--attiva')
  })
  var tab = document.querySelector('.kpms-tab[data-gruppo="' + gruppo + '"][data-target="' + id + '"]')
  if (tab) tab.classList.add('kpms-tab--attiva')
}

// --- Espandi/comprimi una card (attività, schede, sessioni allenamento) --

function toggleDettaglio(id) {
  var el = document.getElementById(id)
  el.classList.toggle('kpms-vista--nascosta')
}

// --- Bottone "+ Aggiungi" dell'header di sezione: nelle sezioni con
// sotto-schede (Organizzazione, Allenamento, Finanze) apre il modale finto
// dell'entità della sotto-scheda attualmente attiva, come fa l'app reale
// tramite AddActionProvider/useRegisterAddAction (qui semplificato: una sola
// mappa statica tab -> modale) -----------------------------------------

var TAB_MODALE = {
  'org-postit': 'modale-postit',
  'org-promemoria': 'modale-promemoria',
  'org-note': 'modale-nota',
  'org-citazioni': 'modale-citazione',
  'all-schede': 'modale-scheda',
  'all-esercizi': 'modale-esercizio',
  'all-sessioni': 'modale-sessione-allenamento',
  'fin-conti': 'modale-conto',
  'fin-transazioni': 'modale-transazione',
  'fin-trasferimenti': 'modale-trasferimento',
  'fin-investimenti': 'modale-investimento',
  'fin-previsioni': 'modale-transazione-ricorrente',
}

function apriModaleAttivo(gruppo, fallback) {
  var attiva = document.querySelector('.kpms-tab--attiva[data-gruppo="' + gruppo + '"]')
  var target = attiva ? attiva.getAttribute('data-target') : null
  var modaleId = (target && TAB_MODALE[target]) || fallback
  apriModale(modaleId)
}

// --- Modale finto (stessa struttura del Modal di react-bootstrap usato
// dall'app reale, mostrata/nascosta a mano senza il bundle JS di Bootstrap) --

function apriModale(id) {
  var backdrop = document.getElementById('demo-backdrop')
  var modale = document.getElementById(id)
  backdrop.style.display = 'block'
  modale.style.display = 'block'
  document.body.classList.add('modal-open')
  // Un frame dopo, per far partire la transizione di opacità/scala (stesse
  // classi .fade/.show di Bootstrap, già presenti nel CSS copiato).
  requestAnimationFrame(function () {
    backdrop.classList.add('show')
    modale.classList.add('show')
  })
}

function chiudiModale(id) {
  var backdrop = document.getElementById('demo-backdrop')
  var modale = document.getElementById(id)
  backdrop.classList.remove('show')
  modale.classList.remove('show')
  setTimeout(function () {
    backdrop.style.display = 'none'
    modale.style.display = 'none'
    document.body.classList.remove('modal-open')
  }, 150)
}

// Handler unico sui form finti: non invia nulla, mostra il messaggio "Form
// finto, non fa nulla" invece di chiudere il modale.
function formFinto(event, msgId) {
  event.preventDefault()
  var msg = document.getElementById(msgId)
  if (msg) {
    msg.classList.remove('d-none')
    msg.classList.add('d-block')
  }
  return false
}

// --- Toast per qualunque altra azione finta (elimina, avvia/ferma
// cronometro, chiudi conto, segna vista, ripristina, ecc.) ----------------

var toastTimer = null
function mostraToast(testo) {
  var toast = document.getElementById('demo-toast')
  toast.textContent = testo
  toast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(function () {
    toast.classList.remove('show')
  }, 2200)
}

function azioneFinta(event) {
  event.preventDefault()
  event.stopPropagation()
  mostraToast('Demo: azione disabilitata in questa versione dimostrativa.')
  return false
}

// --- Heatmap generica (porta in JS vanilla la logica di
// web/src/lib/heatmapAggregation.ts: griglia di 12 mesi, offset lunedì-primo
// (getDay()+6)%7, cella "oggi" evidenziata) --------------------------------

var NOMI_MESE_BREVI = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic']

function generaHeatmap(containerId, titolo, anno, colori, oggiChiave) {
  var container = document.getElementById(containerId)
  container.innerHTML = ''

  // Intestazione: titolo a sinistra, navigazione anno a destra (stessa
  // struttura di Heatmap.tsx — senza questa riga il componente risulta
  // visivamente più piccolo/incompleto rispetto all'app reale).
  var header = document.createElement('div')
  header.className = 'd-flex justify-content-between align-items-center mb-2'
  var titoloEl = document.createElement('span')
  titoloEl.className = 'kpms-card__titolo'
  titoloEl.textContent = titolo
  var nav = document.createElement('div')
  nav.style.display = 'flex'
  nav.style.alignItems = 'center'
  nav.style.gap = '8px'
  var navBtnStyle = 'width:26px;height:26px;border-radius:var(--raggio-bottone);border:1px solid var(--border);background:var(--surface);display:inline-flex;align-items:center;justify-content:center'
  nav.innerHTML =
    '<button type="button" style="' + navBtnStyle + '" onclick="azioneFinta(event)"><i class="fa-solid fa-chevron-left" style="font-size:10px"></i></button>' +
    '<span class="kpms-cifre">' + anno + '</span>' +
    '<button type="button" style="' + navBtnStyle + '" onclick="azioneFinta(event)"><i class="fa-solid fa-chevron-right" style="font-size:10px"></i></button>'
  header.appendChild(titoloEl)
  header.appendChild(nav)
  container.appendChild(header)

  // Valori esatti misurati sull'app reale (Heatmap.tsx, variante non
  // compatta): griglia dei 12 mesi a 6 colonne, gap 16px — il bug del primo
  // tentativo era usare 3 colonne, che rendeva ogni mese (quindi ogni cella,
  // 1fr) quasi il doppio del dovuto.
  var griglia12 = document.createElement('div')
  griglia12.style.display = 'grid'
  griglia12.style.gridTemplateColumns = 'repeat(6, 1fr)'
  griglia12.style.gap = 'var(--spazio-16)'
  container.appendChild(griglia12)

  for (var mese = 0; mese < 12; mese++) {
    var primoGiorno = new Date(anno, mese, 1)
    var ultimoGiorno = new Date(anno, mese + 1, 0)
    var offset = (primoGiorno.getDay() + 6) % 7

    var blocco = document.createElement('div')
    blocco.className = 'kpms-heatmap__mese'

    var titoloMese = document.createElement('div')
    titoloMese.className = 'kpms-heatmap__mese-titolo'
    titoloMese.textContent = NOMI_MESE_BREVI[mese]
    blocco.appendChild(titoloMese)

    var griglia = document.createElement('div')
    griglia.className = 'kpms-heatmap__griglia'
    // Nessun override qui: la classe reale (repeat(7,1fr)) si dimensiona da
    // sola in base alla larghezza del mese, che ora è corretta perché lo è
    // la griglia esterna a 6 colonne qui sopra.

    for (var g = 1; g <= ultimoGiorno.getDate(); g++) {
      var chiave = anno + '-' + String(mese + 1).padStart(2, '0') + '-' + String(g).padStart(2, '0')
      var cella = document.createElement('div')
      cella.className = 'kpms-heatmap__cella'
      cella.style.background = colori[chiave] || 'var(--heatmap-vuota)'
      if (chiave === oggiChiave) cella.style.boxShadow = 'inset 0 0 0 2px var(--accent)'
      if (g === 1) cella.style.gridColumnStart = String(offset + 1)
      griglia.appendChild(cella)
    }

    blocco.appendChild(griglia)
    griglia12.appendChild(blocco)
  }
}

// --- Calendario mensile (stessa logica di offset lunedì-primo, usata per
// evitare di scrivere a mano le ~42 celle della griglia del mese) ---------

function generaCalendario(containerId, anno, mese, eventiPerGiorno, oggiChiave) {
  var container = document.getElementById(containerId)
  container.innerHTML = ''

  var primoGiorno = new Date(anno, mese, 1)
  var offset = (primoGiorno.getDay() + 6) % 7
  var inizioGriglia = new Date(anno, mese, 1 - offset)
  var celle = []
  for (var i = 0; i < 42; i++) {
    var data = new Date(inizioGriglia.getFullYear(), inizioGriglia.getMonth(), inizioGriglia.getDate() + i)
    celle.push({ data: data, fuoriMese: data.getMonth() !== mese })
  }
  while (celle.length > 35 && celle.slice(-7).every(function (c) { return c.fuoriMese })) {
    celle.splice(-7, 7)
  }

  celle.forEach(function (cella) {
    var chiave =
      cella.data.getFullYear() + '-' + String(cella.data.getMonth() + 1).padStart(2, '0') + '-' + String(cella.data.getDate()).padStart(2, '0')
    var div = document.createElement('button')
    div.type = 'button'
    div.className = 'kpms-calendario__cella' + (cella.fuoriMese ? ' kpms-calendario__cella--fuori' : '')
    div.onclick = function () { azioneFinta(event) }

    var numero = document.createElement('span')
    numero.className = 'kpms-calendario__numero' + (chiave === oggiChiave ? ' kpms-calendario__numero--oggi' : '')
    numero.textContent = String(cella.data.getDate())
    div.appendChild(numero)

    var pallini = document.createElement('div')
    pallini.className = 'kpms-calendario__pallini'
    var eventi = eventiPerGiorno[chiave] || []
    eventi.slice(0, 3).forEach(function (colore) {
      var pallino = document.createElement('span')
      pallino.className = 'kpms-calendario__pallino'
      pallino.style.background = colore
      pallini.appendChild(pallino)
    })
    div.appendChild(pallini)

    container.appendChild(div)
  })
}

// --- Grafico a linea generico (stessa formula di LineChart.tsx /
// BalanceLineChart.tsx: viewBox 0..100 in X, coordY normalizzata su min/max) --

function pathLinea(valori, altezza) {
  var min = Math.min.apply(null, valori)
  var max = Math.max.apply(null, valori)
  var range = max - min || 1
  var margine = 10
  var passoX = 100 / (valori.length - 1)
  function coordY(v) {
    return altezza - margine - ((v - min) / range) * (altezza - margine * 2)
  }
  return valori
    .map(function (v, i) {
      return (i === 0 ? 'M' : 'L') + ' ' + i * passoX + ' ' + coordY(v)
    })
    .join(' ')
}
