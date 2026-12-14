# Sito Web Stampa 3D — Guida Rapida

Sito statico al 100% (nessun database, nessun build step, zero dipendenze esterne oltre ai font Google). Puoi ospitarlo gratuitamente ovunque e aggiornarlo in pochi secondi modificando un solo file: `config.js`.

---

## 1. Come aggiornare stato, email e filamenti (`config.js`)

Apri `config.js` con qualsiasi editor (o direttamente da GitHub sul telefono):

- **Stato del servizio in tempo reale:**
  Cambia `serviceStatus`:
  - `'active'` → 🟢 `Attivo · Consegne in 24–48h direttamente in uni`
  - `'busy'` → 🟡 `Coda piena · Tempi attuali: 3–4 giorni`
  - `'paused'` → 🔴 `In pausa per esami · Nuovi preventivi sospesi temporaneamente`
- **Email reale:**
  Sostituisci `'gio.stampa3d@esempio.it'` dentro `contacts.email` con il tuo indirizzo email vero.
- **Filamenti disponibili:**
  Aggiungi o modifica le voci in `filaments.ready` (bobine già in casa) e `filaments.onRequest` (su richiesta).

---

## 2. Come inserire le foto reali nella galleria

1. Copia 3–5 foto delle tue stampe dentro la cartella `img/` (es. `img/stampa-pla.jpg`, `img/stampa-petg.jpg`).
2. In `config.js`, sotto `gallery`, inserisci il percorso nel campo `src`:
   ```js
   src: 'img/stampa-pla.jpg',
   ```
3. Appena `src` è compilato, il sito mostra automaticamente la foto e attiva lo zoom al clic (lightbox).

---

## 3. Come pubblicare il sito gratis (hosting statico)

Puoi trascinare l'intera cartella `sito/` su uno di questi servizi gratuiti (con HTTPS incluso):

1. **Cloudflare Pages (consigliato, veloce e illimitato):**
   - Vai su *Workers & Pages → Create → Pages → Upload assets*, trascina la cartella `sito/` e ottieni subito un URL `https://tuo-nome.pages.dev` (oppure collega una repo GitHub per aggiornare `config.js` anche dal telefono).
2. **Netlify Drop:**
   - Trascina la cartella `sito/` su `app.netlify.com/drop` → online in 10 secondi.
3. **GitHub Pages:**
   - Carica il contenuto di `sito/` in un repository GitHub e attiva *Settings → Pages → Deploy from branch (`main`)*.

Quando il sito sarà online, potrai anche decidere se mettere il link del sito (o mantenere WhatsApp) nel QR code del volantino A5.
