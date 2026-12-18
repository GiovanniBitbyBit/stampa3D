// ============================================================================
// CONFIGURAZIONE RAPIDA DEL SITO — MODIFICA QUI SENZA TOCCARE L'HTML
// Puoi modificare questo file anche da telefono (es. direttamente su GitHub).
// ============================================================================

window.SITE_CONFIG = {
  // 1. STATO DEL SERVIZIO IN TEMPO REALE
  // Valori pronti: 'active' | 'busy' | 'paused'
  serviceStatus: 'active',

  statusPresets: {
    active: {
      dot: 'green',
      label: 'Attivo',
      detail: 'Consegne in 24–48h · IUAV San Biagio (Vicenza)'
    },
    busy: {
      dot: 'yellow',
      label: 'Coda piena',
      detail: 'Tempi attuali: 3–4 giorni'
    },
    paused: {
      dot: 'red',
      label: 'In pausa per esami',
      detail: 'Nuovi preventivi sospesi temporaneamente'
    }
  },

  // 2. CONTATTI RAPIDI
  contacts: {
    whatsappNumber: '393331694845',
    whatsappDisplay: '+39 333 169 4845',
    whatsappMessage: 'Ciao! Vorrei una stima per una stampa 3D',
    // Email di contatto
    email: 'marcongiovanni03@gmail.com',
    emailSubject: 'Preventivo stampa 3D — file in allegato'
  },

  // 3. DISPONIBILITA FILAMENTI E COLORI "LIVE"
  filaments: {
    // Bobine gia in casa pronte per partire subito (24-48h)
    ready: [
      {
        code: 'PLA',
        name: 'PLA Recycled',
        colorName: 'Grigio-verde scuro',
        swatch: '#47554B',
        note: 'Ideale per prototipi estetici, studi di forma e prove rapide.',
        badge: 'Pronto 24–48h'
      },
      {
        code: 'PLA',
        name: 'PLA Galaxy Black',
        colorName: 'Nero glitter fine',
        swatch: '#2A2D36',
        note: 'Finitura elegante con micro-glitter che maschera i layer: ideale per modelli da presentazione.',
        badge: 'Pronto 24–48h'
      },
      {
        code: 'PLA',
        name: 'PLA Bianco',
        colorName: 'Bianco',
        swatch: '#F1F2F4',
        note: 'Perfetto per studi di forma, volumi puliti e superfici facili da verniciare.',
        badge: 'Pronto 24–48h'
      },
      {
        code: 'PLA',
        name: 'PLA Nero',
        colorName: 'Nero pieno',
        swatch: '#16171A',
        note: 'Prototipi estetici, scocche e modelli con profili netti e ad alto contrasto.',
        badge: 'Pronto 24–48h'
      },
      {
        code: 'PETG',
        name: 'PETG Recycled Black',
        colorName: 'Nero pieno',
        swatch: '#191B1F',
        note: 'Perfetto per pezzi definitivi, scocche, cover e incastri robusti.',
        badge: 'Pronto 24–48h'
      }
    ],
    // Materiali o colori speciali da ordinare su richiesta
    onRequest: [
      {
        code: 'PLA / PETG',
        name: 'Altri colori su richiesta',
        detail: 'Colori specifici o finiture particolari — +3–5 gg per ordine bobina.'
      },
      {
        code: 'ABS',
        name: 'Resistenza termica & antiurto',
        detail: 'Rigido e facile da carteggiare o verniciare — su richiesta (+3–5 gg).'
      },
      {
        code: 'TPU',
        name: 'Flessibile & elastico',
        detail: 'Impugnature soft-touch, grip e guarnizioni — su richiesta (+3–5 gg).'
      }
    ]
  },

  // 4. PREZZI E PAGAMENTI
  pricing: {
    minimumOrder: '6 €',
    payments: ['Contanti', 'Satispay', 'PayPal', 'Bonifico istantaneo']
  },

  // 5. GALLERIA STAMPE REALI
  // Quando scatti le foto dei tuoi pezzi, salvale in "img/" (es. "img/stampa-1.jpg")
  // e inserisci il percorso dentro `src: 'img/stampa-1.jpg'`.
  gallery: [
    {
      src: 'img/stampa-dettaglio-fine.jpg',
      tag: 'PLA GALAXY BLACK · DETTAGLIO FINE',
      title: 'Miniatura complessa e micro-dettagli',
      caption: 'Geometrie sottili, pieghe nitide e dettagli definiti stampati in PLA Galaxy Black senza filamenti residui.'
    },
    {
      src: 'img/stampa-mago-retro.jpg',
      tag: 'PLA GALAXY BLACK · DETTAGLIO RETRO',
      title: 'Panneggi del mantello e dettagli scolpiti',
      caption: 'Vista posteriore della stessa stampa: pieghe morbide, capelli definiti e pulizia completa senza residui.'
    },
    {
      src: 'img/stampa-scocca-elettronica.jpg',
      tag: 'PLA GALAXY BLACK · FUNZIONALE',
      title: 'Scocca elettronica su misura',
      caption: 'Guscio in due metà progettato con sedi precise per scheda PCB, connettori e batteria integrata.'
    },
    {
      src: 'img/stampa-scocca-incastro.jpg',
      tag: 'PLA GALAXY BLACK · ACCOPPIAMENTI',
      title: 'Incastro preciso tra le due metà',
      caption: 'Chiusura a filo tra i due gusci con smussi uniformi, spigoli netti e tolleranze calibrate al decimo di millimetro.'
    },
    {
      src: 'img/stampa-nervature-incastri.jpg',
      tag: 'PLA · TOLLERANZE ±0,1 MM',
      title: 'Nervature, torrette viti e incastri',
      caption: 'Piastra tecnica con nervature di irrigidimento, sedi per viti e incastri a coda di rondine pronti al montaggio.'
    },
    {
      src: 'img/stampa-curve-organiche.jpg',
      tag: 'PLA GALAXY BLACK · SUPERFICI CURVE',
      title: 'Volumi organici e superfici morbide',
      caption: 'Raccordi curvi, sporgenze pulite su orecchie e coda e finitura satinata che maschera visivamente i layer.'
    },
    {
      src: 'img/stampa-modellino-sedia.jpg',
      tag: 'PLA · PROTOTIPO IN SCALA',
      title: 'Modello di studio per design del prodotto',
      caption: 'Prototipo in scala con gambe sottili, rinforzi strutturali e geometrie nette per revisioni ed esami.'
    }
  ]
};
