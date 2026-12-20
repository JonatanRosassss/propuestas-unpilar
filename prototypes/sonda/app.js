(() => {
  'use strict';

  const DASH = '\u2014';

  const MOCK_SITES = {
    compragamer: {
      id: 'compragamer',
      tabLabel: 'CompraGamer Hardware',
      siteName: 'CompraGamer',
      url: 'compragamer.com/productos/hardware',
      brand: 'CompraGamer',
      nav: 'Hardware · Componentes · Ofertas',
      items: [
        {
          id: 'cg-ddr5',
          title: 'Memoria DDR5 32GB Kingston Fury',
          sub: '2x16GB · 6000MHz CL36',
          valueText: '$164.900',
          numericValue: 164900,
          kind: 'price',
          label: 'Precio contado',
          selector: '.cg-card[data-sku="ddr5"] .precio',
          suggestedRule: 'lt',
          suggestedTarget: '$155.000',
          suggestedNum: 155000,
          altDrop: 14500,
          altRise: 11200
        },
        {
          id: 'cg-ssd',
          title: 'SSD NVMe 1TB WD Black SN850X',
          sub: 'PCIe 4.0 · Lectura 7300 MB/s',
          valueText: '$118.400',
          numericValue: 118400,
          kind: 'price',
          label: 'Precio contado',
          selector: '.cg-card[data-sku="sn850x"] .precio',
          suggestedRule: 'lt',
          suggestedTarget: '$105.000',
          suggestedNum: 105000,
          altDrop: 15900,
          altRise: 8900
        },
        {
          id: 'cg-psu',
          title: 'Fuente 750W 80+ Gold Modular',
          sub: 'Certificación Gold · Garantía 5 años',
          valueText: '$139.000',
          numericValue: 139000,
          kind: 'price',
          label: 'Precio contado',
          selector: '.cg-card[data-sku="psu750"] .precio',
          suggestedRule: 'lt',
          suggestedTarget: '$125.000',
          suggestedNum: 125000,
          altDrop: 18500,
          altRise: 9500
        },
        {
          id: 'cg-stock',
          title: 'RTX 4070 Super 12GB Dual',
          sub: 'Depósito Parque Patricios',
          valueText: 'Sin stock',
          numericValue: null,
          kind: 'text',
          label: 'Estado stock',
          selector: '.cg-card[data-sku="4070s"] .stock',
          suggestedRule: 'contains',
          suggestedTarget: 'Disponible',
          suggestedStates: ['Sin stock', 'Pocas unidades', 'Disponible'],
          simulatedValue: 'Disponible'
        }
      ]
    },
    unpilar: {
      id: 'unpilar',
      tabLabel: 'Campus UNPilar Notas',
      siteName: 'UNPilar',
      url: 'campus.unpilar.edu.ar/mis-cursadas',
      brand: 'Campus UNPilar',
      nav: 'Cursadas · Actas · Mesas',
      items: [
        {
          id: 'up-fisica',
          title: 'Física I',
          sub: 'Comisión 2B · 2do cuatrimestre',
          valueText: 'En corrección',
          numericValue: null,
          kind: 'text',
          label: 'Estado del acta',
          selector: '#cursada-fis1 .estado-acta',
          suggestedRule: 'contains',
          suggestedTarget: 'Aprobado',
          suggestedStates: ['Sin acta', 'En corrección', 'Aprobado'],
          simulatedValue: 'Aprobado (7)'
        },
        {
          id: 'up-bd',
          title: 'Base de Datos',
          sub: 'Parcial recuperatorio · Aula 4',
          valueText: 'Pendiente nota',
          numericValue: null,
          kind: 'text',
          label: 'Calificación',
          selector: '#cursada-bd .nota-final',
          suggestedRule: 'contains',
          suggestedTarget: 'Promocionada',
          suggestedStates: ['Pendiente nota', 'En revisión', 'Promocionada'],
          simulatedValue: 'Promocionada (9)'
        },
        {
          id: 'up-so',
          title: 'Sistemas Operativos',
          sub: 'Trabajo práctico integrador',
          valueText: 'Entregado',
          numericValue: null,
          kind: 'text',
          label: 'Estado TP',
          selector: '#cursada-so .estado-tp',
          suggestedRule: 'any',
          suggestedTarget: '',
          suggestedStates: ['Entregado', 'Observado', 'Aprobado'],
          simulatedValue: 'Aprobado (8)'
        },
        {
          id: 'up-final',
          title: 'Mesa final Álgebra II',
          sub: 'Llamado febrero 2027',
          valueText: '24/02/2027',
          numericValue: null,
          kind: 'text',
          label: 'Fecha de mesa',
          selector: '#mesa-alg2 .fecha',
          suggestedRule: 'any',
          suggestedTarget: '',
          suggestedStates: ['24/02/2027', 'Reprogramada'],
          simulatedValue: '26/02/2027'
        }
      ]
    },
    turnos: {
      id: 'turnos',
      tabLabel: 'Turnos Pilar',
      siteName: 'Pilar',
      url: 'turnos.pilar.gov.ar/tramites',
      brand: 'Municipalidad de Pilar',
      nav: 'Licencias · DNI · VTV',
      items: [
        {
          id: 'tp-b1',
          title: 'Renovación licencia B1',
          sub: 'Sede Pilar Centro · Mañana',
          valueText: '0 cupos',
          numericValue: null,
          kind: 'text',
          label: 'Disponibilidad',
          selector: '.tramite-b1 .cupos',
          suggestedRule: 'contains',
          suggestedTarget: 'disponible',
          suggestedStates: ['0 cupos', 'Con cupos'],
          simulatedValue: '3 cupos disponibles'
        },
        {
          id: 'tp-cat',
          title: 'Ampliación de categoría',
          sub: 'Pista vial Panamericana km 50',
          valueText: 'Sin turno',
          numericValue: null,
          kind: 'text',
          label: 'Estado turnos',
          selector: '.tramite-amp .estado',
          suggestedRule: 'contains',
          suggestedTarget: 'Habilitado',
          suggestedStates: ['Sin turno', 'Habilitado'],
          simulatedValue: 'Habilitado (2)'
        },
        {
          id: 'tp-dni',
          title: 'Duplicado DNI exprés',
          sub: 'Delegación Del Viso',
          valueText: 'Próxima semana',
          numericValue: null,
          kind: 'text',
          label: 'Próxima fecha',
          selector: '.tramite-dni .fecha',
          suggestedRule: 'any',
          suggestedTarget: '',
          suggestedStates: ['Próxima semana', 'Turno hoy'],
          simulatedValue: 'Disponible mañana'
        },
        {
          id: 'tp-vtv',
          title: 'Verificación VTV particular',
          sub: 'Planta Pilar Norte',
          valueText: '18/01/2027',
          numericValue: null,
          kind: 'text',
          label: 'Turno más cercano',
          selector: '.tramite-vtv .fecha',
          suggestedRule: 'any',
          suggestedTarget: '',
          suggestedStates: ['18/01/2027', 'Adelantado'],
          simulatedValue: '04/01/2027'
        }
      ]
    }
  };

  function createInitialProbes() {
    return [
      {
        id: 'rtx-4060',
        name: 'RTX 4060 8GB',
        site: 'CompraGamer',
        url: 'compragamer.com/producto/14829',
        kind: 'price',
        conditionLabel: '< $510.000',
        ruleType: 'lt',
        threshold: 510000,
        targetText: '',
        currentValue: 489500,
        previousValue: 520000,
        delta: -30500,
        currentDisplay: '$489.500',
        previousDisplay: '$520.000',
        status: 'alerta',
        statusLabel: 'Sin revisar',
        unreviewed: true,
        alertTone: 'positive',
        hasError: false,
        checks24h: 48,
        channels: ['Telegram'],
        frequency: 'c/ 15 min',
        reticleLabel: 'Precio contado',
        selector: '.precio-contado-especial',
        contextHeading: 'MSI GeForce RTX 4060 8GB Ventus 2X',
        contextSub: 'Stock inmediato · Garantía oficial 36 meses',
        lastChangeTime: 'Hoy 18:42',
        annotation: '-$30.500 · Umbral cruzado',
        confirmText: '2 lecturas seguidas',
        simStep: 0,
        history: [
          { label: '14 dic', shortLabel: '14 dic', value: 526000 },
          { label: '15 dic', shortLabel: '15 dic', value: 526000 },
          { label: '16 dic', shortLabel: '16 dic', value: 522000 },
          { label: '17 dic', shortLabel: '17 dic', value: 522000 },
          { label: '18 dic 09:00', shortLabel: '18 dic', value: 520000 },
          { label: 'Hoy 18:27', shortLabel: '', value: 520000 },
          { label: 'Hoy 18:42', shortLabel: 'Hoy', value: 489500 }
        ],
        recentChecks: [
          { time: '18:42', reading: '$489.500', outcome: 'Umbral cruzado', tone: 'positive', isMono: true },
          { time: '18:27', reading: '$520.000', outcome: 'Sin cambios', tone: 'neutral', isMono: true },
          { time: '18:12', reading: '$520.000', outcome: 'Sin cambios', tone: 'neutral', isMono: true }
        ]
      },
      {
        id: 'acta-alg2',
        name: 'Acta Algoritmos II',
        site: 'UNPilar',
        url: 'campus.unpilar.edu.ar/actas/alg2',
        kind: 'text',
        conditionLabel: 'contiene "Aprobado"',
        ruleType: 'contains',
        threshold: null,
        targetText: 'Aprobado',
        currentValue: null,
        previousValue: null,
        delta: null,
        currentDisplay: 'Aprobado (8)',
        previousDisplay: 'En corrección',
        status: 'alerta',
        statusLabel: 'Sin revisar',
        unreviewed: true,
        alertTone: 'positive',
        hasError: false,
        checks24h: 36,
        channels: ['Telegram', 'Email'],
        frequency: 'c/ 20 min',
        reticleLabel: 'Estado del acta',
        selector: '#acta-row-alg2 .estado',
        contextHeading: 'Algoritmos II · Comisión 1A',
        contextSub: 'Acta regular Nro 2026-412 · Lic. en Sistemas',
        lastChangeTime: 'Hoy 17:15',
        annotation: 'Aprobado (8) · Hoy 17:15',
        confirmText: 'Publicado en SIU',
        simStep: 0,
        stateLanes: ['Sin acta', 'En corrección', 'Aprobado'],
        history: [
          { label: '14 dic', shortLabel: '14 dic', stateIdx: 0, valueText: 'Sin acta' },
          { label: '16 dic', shortLabel: '16 dic', stateIdx: 1, valueText: 'En corrección' },
          { label: '18 dic', shortLabel: '18 dic', stateIdx: 1, valueText: 'En corrección' },
          { label: 'Hoy 16:55', shortLabel: '', stateIdx: 1, valueText: 'En corrección' },
          { label: 'Hoy 17:15', shortLabel: 'Hoy', stateIdx: 2, valueText: 'Aprobado (8)' }
        ],
        recentChecks: [
          { time: '17:15', reading: 'Aprobado (8)', outcome: 'Coincide regla', tone: 'positive', isMono: false },
          { time: '16:55', reading: 'En corrección', outcome: 'Sin cambios', tone: 'neutral', isMono: false },
          { time: '16:35', reading: 'En corrección', outcome: 'Sin cambios', tone: 'neutral', isMono: false }
        ]
      },
      {
        id: 'monitor-lg',
        name: 'Monitor LG 24" IPS',
        site: 'MercadoLibre',
        url: 'articulo.mercadolibre.com.ar/MLA-1842',
        kind: 'price',
        conditionLabel: '< $240.000',
        ruleType: 'lt',
        threshold: 240000,
        targetText: '',
        currentValue: 268900,
        previousValue: 268900,
        delta: 0,
        currentDisplay: '$268.900',
        previousDisplay: '$268.900',
        status: 'vigilando',
        statusLabel: 'Vigilando',
        unreviewed: false,
        alertTone: 'neutral',
        hasError: false,
        checks24h: 24,
        channels: ['Discord'],
        frequency: 'c/ 30 min',
        reticleLabel: 'Precio final',
        selector: '.andes-money-amount__fraction',
        contextHeading: 'Monitor Gamer LG 24MS500 24" IPS 100Hz Full HD',
        contextSub: 'Envío gratis Full · Tienda oficial LG Argentina',
        lastChangeTime: '17 dic 14:20',
        annotation: 'A $28.900 del objetivo',
        confirmText: 'Sin cruce de umbral',
        simStep: 0,
        history: [
          { label: '14 dic', shortLabel: '14 dic', value: 274500 },
          { label: '15 dic', shortLabel: '15 dic', value: 274500 },
          { label: '16 dic', shortLabel: '16 dic', value: 271000 },
          { label: '17 dic', shortLabel: '17 dic', value: 268900 },
          { label: '18 dic', shortLabel: '18 dic', value: 268900 },
          { label: 'Hoy 18:30', shortLabel: 'Hoy', value: 268900 }
        ],
        recentChecks: [
          { time: '18:30', reading: '$268.900', outcome: 'Sin cambios', tone: 'neutral', isMono: true },
          { time: '18:00', reading: '$268.900', outcome: 'Sin cambios', tone: 'neutral', isMono: true },
          { time: '17:30', reading: '$268.900', outcome: 'Sin cambios', tone: 'neutral', isMono: true }
        ]
      },
      {
        id: 'turnos-pilar',
        name: 'Turnos Licencias',
        site: 'Pilar',
        url: 'turnos.pilar.gov.ar/licencias/renovar',
        kind: 'text',
        conditionLabel: 'aparece "disponible"',
        ruleType: 'contains',
        threshold: null,
        targetText: 'disponible',
        currentValue: null,
        previousValue: null,
        delta: null,
        currentDisplay: '0 cupos',
        previousDisplay: '0 cupos',
        status: 'sin-cupos',
        statusLabel: 'Sin cupos',
        unreviewed: false,
        alertTone: 'neutral',
        hasError: false,
        checks24h: 22,
        channels: ['Telegram'],
        frequency: 'c/ 10 min',
        reticleLabel: 'Disponibilidad',
        selector: '.cupos-banner strong',
        contextHeading: 'Renovación licencia particular B1',
        contextSub: 'Centro Emisor Pilar · Próximos 14 días',
        lastChangeTime: 'Sin cambios hoy',
        annotation: '0 cupos habilitados',
        confirmText: 'Verificado hace 4 min',
        simStep: 0,
        stateLanes: ['0 cupos', 'Con cupos'],
        history: [
          { label: '14 dic', shortLabel: '14 dic', stateIdx: 0, valueText: '0 cupos' },
          { label: '16 dic', shortLabel: '16 dic', stateIdx: 0, valueText: '0 cupos' },
          { label: '18 dic', shortLabel: '18 dic', stateIdx: 0, valueText: '0 cupos' },
          { label: 'Hoy 18:38', shortLabel: 'Hoy', stateIdx: 0, valueText: '0 cupos' }
        ],
        recentChecks: [
          { time: '18:38', reading: '0 cupos', outcome: 'Sin cupos', tone: 'neutral', isMono: false },
          { time: '18:28', reading: '0 cupos', outcome: 'Sin cupos', tone: 'neutral', isMono: false },
          { time: '18:18', reading: '0 cupos', outcome: 'Sin cupos', tone: 'neutral', isMono: false }
        ]
      },
      {
        id: 'boletin-becas',
        name: 'Boletín Oficial',
        site: 'Becas',
        url: 'boletinoficial.gob.ar/becas-prog',
        kind: 'text',
        conditionLabel: 'cualquier cambio',
        ruleType: 'any',
        threshold: null,
        targetText: '',
        currentValue: null,
        previousValue: null,
        delta: null,
        currentDisplay: 'Sin cambios',
        previousDisplay: 'Sin cambios',
        status: 'vigilando',
        statusLabel: 'Vigilando',
        unreviewed: false,
        alertTone: 'neutral',
        hasError: false,
        checks24h: 12,
        channels: ['Email'],
        frequency: 'c/ 1 h',
        reticleLabel: 'Bloque resoluciones',
        selector: 'article.becas-lista',
        contextHeading: 'Convocatoria Becas Progresar Superior 2027',
        contextSub: 'Primera sección · Secretaría de Educación',
        lastChangeTime: '16 dic 08:05',
        annotation: 'Huella DOM sin variación',
        confirmText: 'Última lectura 18:05',
        simStep: 0,
        stateLanes: ['Sin cambios', 'Actualizado'],
        history: [
          { label: '14 dic', shortLabel: '14 dic', stateIdx: 0, valueText: 'Sin cambios' },
          { label: '16 dic', shortLabel: '16 dic', stateIdx: 0, valueText: 'Sin cambios' },
          { label: '18 dic', shortLabel: '18 dic', stateIdx: 0, valueText: 'Sin cambios' },
          { label: 'Hoy 18:05', shortLabel: 'Hoy', stateIdx: 0, valueText: 'Sin cambios' }
        ],
        recentChecks: [
          { time: '18:05', reading: 'Sin cambios', outcome: 'Lectura OK', tone: 'neutral', isMono: false },
          { time: '17:05', reading: 'Sin cambios', outcome: 'Lectura OK', tone: 'neutral', isMono: false },
          { time: '16:05', reading: 'Sin cambios', outcome: 'Lectura OK', tone: 'neutral', isMono: false }
        ]
      }
    ];
  }

  const state = {
    probes: createInitialProbes(),
    selectedProbeId: 'rtx-4060',
    view: 'sondas', // 'sondas' | 'alertas' | 'canales'
    searchQuery: '',
    showAllRows: false,
    inspectorTab: 'mira', // 'mira' | 'diff' | 'aviso'
    noticeChannel: 'Telegram', // 'Telegram' | 'Discord' | 'Email'
    channels: {
      Telegram: {
        name: 'Telegram',
        enabled: true,
        target: '@nico_ferreira_bot',
        fieldLabel: 'Usuario o Chat ID',
        desc: 'Aviso instantáneo al celular con comparativa antes/ahora y enlace directo al sitio.'
      },
      Discord: {
        name: 'Discord',
        enabled: true,
        target: '#alertas-hardware',
        fieldLabel: 'Canal o Webhook',
        desc: 'Embed compacto en tu servidor para seguir precios, stock y reposiciones en grupo.'
      },
      Email: {
        name: 'Email',
        enabled: true,
        target: 'nicolas.ferreira@unpilar.edu.ar',
        fieldLabel: 'Casilla de destino',
        desc: 'Resumen verificable con marca de tiempo exacta, ideal para actas y boletines oficiales.'
      }
    },
    modalOpen: false,
    modalSite: 'compragamer',
    pickedItem: null,
    clockMinutesOffset: 0
  };

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatARS(num) {
    const abs = Math.round(Math.abs(num));
    const parts = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `$${parts}`;
  }

  function formatSignedARS(delta) {
    if (delta === null || delta === undefined) return DASH;
    if (delta === 0) return '+$0';
    const sign = delta > 0 ? '+' : '-';
    return `${sign}${formatARS(delta)}`;
  }

  function formatAxisK(num) {
    if (num >= 1000) {
      const k = num / 1000;
      const label = Number.isInteger(k) ? k : k.toFixed(1).replace('.', ',');
      return `$${label}k`;
    }
    return `$${num}`;
  }

  function parseARSInput(str) {
    const digits = String(str || '').replace(/[^\d]/g, '');
    return digits ? parseInt(digits, 10) : null;
  }

  function nextClockTime() {
    state.clockMinutesOffset += 2;
    const baseMin = 18 * 60 + 42 + state.clockMinutesOffset;
    const hh = String(Math.floor(baseMin / 60) % 24).padStart(2, '0');
    const mm = String(baseMin % 60).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function getSelectedProbe() {
    return state.probes.find((p) => p.id === state.selectedProbeId) || state.probes[0];
  }

  function computeMetrics() {
    const activeCount = state.probes.length;
    const unreviewedProbes = state.probes.filter((p) => p.unreviewed);
    const unreviewedCount = unreviewedProbes.length;
    const checksSum = state.probes.reduce((acc, p) => acc + p.checks24h, 0);
    const errorCount = state.probes.filter((p) => p.hasError).length;
    const hasNegativeAlert = unreviewedProbes.some((p) => p.alertTone === 'negative');
    return { activeCount, unreviewedCount, checksSum, errorCount, hasNegativeAlert };
  }

  function validateState(isInitial = false) {
    const metrics = computeMetrics();
    console.assert(metrics.activeCount === state.probes.length, 'Error de integridad: total de sondas no coincide.');
    console.assert(
      metrics.unreviewedCount === state.probes.filter((p) => p.unreviewed).length,
      'Error de integridad: alertas sin revisar no coinciden.'
    );
    console.assert(
      metrics.checksSum === state.probes.reduce((sum, p) => sum + p.checks24h, 0),
      'Error de integridad: suma de chequeos 24 h no coincide.'
    );
    console.assert(
      metrics.errorCount === state.probes.filter((p) => p.hasError).length,
      'Error de integridad: conteo de errores no coincide.'
    );
    state.probes.forEach((p) => {
      if (p.kind === 'price' && p.previousValue !== null && p.currentValue !== null) {
        console.assert(
          p.currentValue - p.previousValue === p.delta,
          `Error de delta en ${p.name}: esperado ${p.currentValue - p.previousValue}, recibido ${p.delta}`
        );
      }
    });
    if (isInitial) {
      console.assert(metrics.activeCount === 5, 'Seed inicial debe tener 5 sondas.');
      console.assert(metrics.unreviewedCount === 2, 'Seed inicial debe tener 2 alertas sin revisar.');
      console.assert(metrics.checksSum === 142, 'Seed inicial debe sumar exactamente 142 chequeos en 24 h.');
      console.assert(metrics.errorCount === 0, 'Seed inicial debe tener 0 errores.');
    }
    return metrics;
  }

  function getFilteredProbes() {
    let list = [...state.probes];
    if (state.view === 'alertas') {
      list = list.filter((p) => p.unreviewed);
    }
    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.site.toLowerCase().includes(q) ||
          p.conditionLabel.toLowerCase().includes(q) ||
          p.statusLabel.toLowerCase().includes(q)
      );
    }
    return list;
  }

  function getDeltaDisplay(probe) {
    if (probe.kind === 'price') {
      return {
        text: formatSignedARS(probe.delta),
        isMono: true,
        tone: probe.delta === 0 ? 'neutral' : probe.alertTone === 'negative' ? 'negative' : 'positive'
      };
    }
    if (probe.currentDisplay !== probe.previousDisplay) {
      return {
        text: 'Cambió',
        isMono: false,
        tone: probe.alertTone === 'negative' ? 'negative' : 'positive'
      };
    }
    return { text: DASH, isMono: false, tone: 'neutral' };
  }

  function getPillToneClass(probe) {
    if (probe.unreviewed) {
      return probe.alertTone === 'negative' ? 'is-negative' : 'is-positive';
    }
    if (probe.status === 'sin-cupos') return 'is-muted';
    return '';
  }

  /* ---------- DOM Refs ---------- */
  const el = {
    railButtons: document.querySelectorAll('.rail-btn'),
    railAlertCount: document.getElementById('railAlertCount'),
    brandHome: document.getElementById('brandHome'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    checkAllBtn: document.getElementById('checkAllBtn'),
    newProbeBtn: document.getElementById('newProbeBtn'),
    probesView: document.getElementById('probesView'),
    channelsView: document.getElementById('channelsView'),
    channelsGrid: document.getElementById('channelsGrid'),
    channelsSummary: document.getElementById('channelsSummary'),
    pageTitle: document.getElementById('pageTitle'),
    findingLine: document.getElementById('findingLine'),
    markAllReadBtn: document.getElementById('markAllReadBtn'),
    kpiActive: document.getElementById('kpiActive'),
    kpiUnreviewed: document.getElementById('kpiUnreviewed'),
    kpiChecks: document.getElementById('kpiChecks'),
    kpiErrors: document.getElementById('kpiErrors'),
    chartTitle: document.getElementById('chartTitle'),
    chartSub: document.getElementById('chartSub'),
    chartCurrent: document.getElementById('chartCurrent'),
    chartDelta: document.getElementById('chartDelta'),
    chartWrap: document.getElementById('chartWrap'),
    stepChartSvg: document.getElementById('stepChartSvg'),
    chartTooltip: document.getElementById('chartTooltip'),
    tableCount: document.getElementById('tableCount'),
    toggleRowsBtn: document.getElementById('toggleRowsBtn'),
    probesTbody: document.getElementById('probesTbody'),
    tableEmpty: document.getElementById('tableEmpty'),
    emptyTitle: document.getElementById('emptyTitle'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    inspector: document.getElementById('inspector'),
    mobileBackBtn: document.getElementById('mobileBackBtn'),
    inspTitle: document.getElementById('inspTitle'),
    inspMeta: document.getElementById('inspMeta'),
    inspMarkReadBtn: document.getElementById('inspMarkReadBtn'),
    inspTabs: document.querySelectorAll('.insp-tab'),
    tabMira: document.getElementById('tabMira'),
    tabDiff: document.getElementById('tabDiff'),
    tabAviso: document.getElementById('tabAviso'),
    domPreviewFrame: document.getElementById('domPreviewFrame'),
    miraMetaList: document.getElementById('miraMetaList'),
    diffPanelContent: document.getElementById('diffPanelContent'),
    chanTabs: document.querySelectorAll('.chan-tab'),
    noticePreview: document.getElementById('noticePreview'),
    editChannelLink: document.getElementById('editChannelLink'),
    simulateBtn: document.getElementById('simulateBtn'),
    logTotalChecks: document.getElementById('logTotalChecks'),
    recentChecksList: document.getElementById('recentChecksList'),
    pickerModal: document.getElementById('pickerModal'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    cancelModalBtn: document.getElementById('cancelModalBtn'),
    siteTabs: document.querySelectorAll('.site-tab'),
    mockBrowserUrl: document.getElementById('mockBrowserUrl'),
    pickerStateHint: document.getElementById('pickerStateHint'),
    mockViewport: document.getElementById('mockViewport'),
    mockPageContent: document.getElementById('mockPageContent'),
    hoverReticle: document.getElementById('hoverReticle'),
    hoverReticleTag: document.getElementById('hoverReticleTag'),
    lockedReticle: document.getElementById('lockedReticle'),
    lockedReticleTag: document.getElementById('lockedReticleTag'),
    createProbeForm: document.getElementById('createProbeForm'),
    pickedValueText: document.getElementById('pickedValueText'),
    pickedSelectorText: document.getElementById('pickedSelectorText'),
    probeNameInput: document.getElementById('probeNameInput'),
    probeRuleType: document.getElementById('probeRuleType'),
    probeRuleValue: document.getElementById('probeRuleValue'),
    probeFreq: document.getElementById('probeFreq'),
    probeChannel: document.getElementById('probeChannel'),
    formError: document.getElementById('formError'),
    toastStack: document.getElementById('toastStack')
  };

  /* ---------- Rendering: Header, Rail, KPIs ---------- */
  function renderChromeAndKPIs(metrics) {
    // Rail active states
    el.railButtons.forEach((btn) => {
      const target = btn.dataset.view;
      const active =
        (state.modalOpen && target === 'simulador') || (!state.modalOpen && target === state.view);
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    el.railAlertCount.textContent = String(metrics.unreviewedCount);
    el.railAlertCount.hidden = metrics.unreviewedCount === 0;

    // Views visibility
    const showChannels = state.view === 'canales';
    el.probesView.hidden = showChannels;
    el.channelsView.hidden = !showChannels;

    // Heading & dynamic finding
    if (state.view === 'alertas') {
      el.pageTitle.textContent = 'Alertas sin revisar';
      el.findingLine.textContent =
        metrics.unreviewedCount === 0
          ? `Todo al día · ${metrics.checksSum} chequeos en las últimas 24 h · ${metrics.errorCount} errores`
          : `${metrics.unreviewedCount} ${metrics.unreviewedCount === 1 ? 'cambio pendiente' : 'cambios pendientes'} de revisión · ${metrics.errorCount} errores`;
    } else {
      el.pageTitle.textContent = 'Sondas activas';
      const cambioWord = metrics.unreviewedCount === 1 ? 'cambio sin revisar' : 'cambios sin revisar';
      el.findingLine.textContent = `${metrics.unreviewedCount} ${cambioWord} en las últimas 24 h · ${metrics.errorCount} errores`;
    }

    el.markAllReadBtn.hidden = metrics.unreviewedCount === 0;

    // KPI Strip
    el.kpiActive.textContent = String(metrics.activeCount);
    el.kpiUnreviewed.textContent = String(metrics.unreviewedCount);
    el.kpiUnreviewed.classList.remove('is-positive', 'is-negative', 'is-zero');
    if (metrics.unreviewedCount === 0) {
      el.kpiUnreviewed.classList.add('is-zero');
    } else if (metrics.hasNegativeAlert) {
      el.kpiUnreviewed.classList.add('is-negative');
    } else {
      el.kpiUnreviewed.classList.add('is-positive');
    }

    el.kpiChecks.textContent = String(metrics.checksSum);
    el.kpiErrors.textContent = String(metrics.errorCount);
    el.kpiErrors.classList.toggle('is-zero', metrics.errorCount === 0);
    el.kpiErrors.classList.toggle('is-negative', metrics.errorCount > 0);
  }

  /* ---------- Rendering: Honest SVG Step-Chart ---------- */
  function createSvgEl(tag, attrs = {}) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    return node;
  }

  function renderStepChart(probe) {
    if (!probe) return;
    const svg = el.stepChartSvg;
    el.chartTooltip.hidden = true;

    el.chartTitle.textContent = probe.name;
    el.chartSub.textContent = `${probe.site} · Objetivo ${probe.conditionLabel}`;

    const isPrice = probe.kind === 'price';
    el.chartCurrent.textContent = probe.currentDisplay;
    el.chartCurrent.classList.toggle('is-text', !isPrice);

    const deltaInfo = getDeltaDisplay(probe);
    el.chartDelta.textContent = deltaInfo.text;
    el.chartDelta.classList.toggle('mono-val', deltaInfo.isMono);
    el.chartDelta.classList.remove('is-positive', 'is-negative');
    if (deltaInfo.tone === 'positive') el.chartDelta.classList.add('is-positive');
    if (deltaInfo.tone === 'negative') el.chartDelta.classList.add('is-negative');

    const wrapRect = el.chartWrap.getBoundingClientRect();
    const width = Math.max(280, Math.floor(wrapRect.width || 680));
    const height = width < 480 ? 156 : 168;

    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(height));
    svg.innerHTML = '';

    if (isPrice) {
      drawPriceStepChart(svg, probe, width, height);
    } else {
      drawStateTimelineChart(svg, probe, width, height);
    }
  }

  function drawPriceStepChart(svg, probe, width, height) {
    const padL = 50;
    const padR = 16;
    const padT = 18;
    const padB = 26;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const pts = probe.history;
    const vals = pts.map((p) => p.value);
    if (probe.threshold !== null) vals.push(probe.threshold);
    let rawMin = Math.min(...vals);
    let rawMax = Math.max(...vals);

    if (rawMin === rawMax) {
      rawMin -= 15000;
      rawMax += 15000;
    }

    // Nice scale bounds matching RTX 4060 cleanly ($470k-$530k)
    let yMin;
    let yMax;
    let step;
    if (probe.id === 'rtx-4060' && rawMin >= 470000 && rawMax <= 530000) {
      yMin = 470000;
      yMax = 530000;
      step = 20000;
    } else {
      const span = rawMax - rawMin;
      step = span <= 30000 ? 10000 : span <= 60000 ? 20000 : 25000;
      yMin = Math.floor((rawMin - step * 0.45) / step) * step;
      yMax = Math.ceil((rawMax + step * 0.45) / step) * step;
      while ((yMax - yMin) / step > 4) step *= 2;
    }

    const xAt = (idx) =>
      pts.length === 1 ? padL + plotW / 2 : padL + (idx / (pts.length - 1)) * plotW;
    const yAt = (v) => padT + ((yMax - v) / (yMax - yMin)) * plotH;

    // Horizontal gridlines & Y ticks
    for (let v = yMin; v <= yMax; v += step) {
      const y = Math.round(yAt(v)) + 0.5;
      svg.appendChild(
        createSvgEl('line', {
          x1: padL,
          y1: y,
          x2: width - padR,
          y2: y,
          stroke: '#1F1F23',
          'stroke-width': 1
        })
      );
      const tick = createSvgEl('text', {
        x: padL - 8,
        y: y + 4,
        fill: '#94948E',
        'font-size': 11,
        'text-anchor': 'end',
        'font-family': 'Archivo, system-ui, sans-serif'
      });
      tick.textContent = formatAxisK(v);
      svg.appendChild(tick);
    }

    // Target threshold dashed line
    if (probe.threshold !== null) {
      const ty = Math.round(yAt(probe.threshold)) + 0.5;
      svg.appendChild(
        createSvgEl('line', {
          x1: padL,
          y1: ty,
          x2: width - padR,
          y2: ty,
          stroke: '#5E5E66',
          'stroke-width': 1,
          'stroke-dasharray': '4 4'
        })
      );
      const opSign = probe.ruleType === 'gt' ? '>' : '<';
      const targetTxt = createSvgEl('text', {
        x: padL + 4,
        y: ty - 6,
        fill: '#A8A8A3',
        'font-size': 10.5,
        'font-family': 'Archivo, system-ui, sans-serif'
      });
      targetTxt.textContent = `Objetivo ${opSign} ${formatARS(probe.threshold)}`;
      svg.appendChild(targetTxt);
    }

    // Build honest orthogonal step paths
    const lastIdx = pts.length - 1;
    const changedLast = lastIdx >= 1 && pts[lastIdx].value !== pts[lastIdx - 1].value;

    let mainD = '';
    const mainEnd = changedLast ? lastIdx - 1 : lastIdx;
    for (let i = 0; i <= mainEnd; i++) {
      const x = xAt(i);
      const y = yAt(pts[i].value);
      if (i === 0) mainD = `M ${x.toFixed(1)} ${y.toFixed(1)}`;
      else mainD += ` H ${x.toFixed(1)} V ${y.toFixed(1)}`;
    }
    if (changedLast) {
      // Extend horizontally to the moment of the drop before turning vertically
      mainD += ` H ${xAt(lastIdx).toFixed(1)}`;
    }

    svg.appendChild(
      createSvgEl('path', {
        d: mainD,
        fill: 'none',
        stroke: '#E0961F',
        'stroke-width': 1.5,
        'stroke-linejoin': 'miter',
        'stroke-linecap': 'square'
      })
    );

    if (changedLast) {
      const dropColor = probe.alertTone === 'negative' ? '#E85D71' : '#3EC27D';
      const xDrop = xAt(lastIdx);
      const yPrev = yAt(pts[lastIdx - 1].value);
      const yCurr = yAt(pts[lastIdx].value);

      svg.appendChild(
        createSvgEl('path', {
          d: `M ${xDrop.toFixed(1)} ${yPrev.toFixed(1)} V ${yCurr.toFixed(1)}`,
          fill: 'none',
          stroke: dropColor,
          'stroke-width': 2.25,
          'stroke-linecap': 'square'
        })
      );

      // Final point marker
      svg.appendChild(
        createSvgEl('rect', {
          x: (xDrop - 3.5).toFixed(1),
          y: (yCurr - 3.5).toFixed(1),
          width: 7,
          height: 7,
          fill: dropColor,
          stroke: '#111113',
          'stroke-width': 1
        })
      );

      // Inline annotation placed safely inside plot bounds
      const labelY = yCurr > height - padB - 20 ? yCurr - 10 : yCurr + 16;
      const annText = createSvgEl('text', {
        x: xDrop - 8,
        y: labelY,
        fill: dropColor,
        'font-size': 11,
        'font-weight': 500,
        'text-anchor': 'end',
        'font-family': 'Archivo, system-ui, sans-serif'
      });
      annText.textContent = probe.annotation;
      svg.appendChild(annText);
    } else if (pts.length > 0) {
      const xEnd = xAt(lastIdx);
      const yEnd = yAt(pts[lastIdx].value);
      svg.appendChild(
        createSvgEl('rect', {
          x: (xEnd - 3).toFixed(1),
          y: (yEnd - 3).toFixed(1),
          width: 6,
          height: 6,
          fill: '#E0961F',
          stroke: '#111113',
          'stroke-width': 1
        })
      );
      const note = createSvgEl('text', {
        x: xEnd - 8,
        y: Math.max(padT + 14, yEnd - 10),
        fill: '#A8A8A3',
        'font-size': 11,
        'text-anchor': 'end',
        'font-family': 'Archivo, system-ui, sans-serif'
      });
      note.textContent = probe.annotation;
      svg.appendChild(note);
    }

    // X ticks (clean subset on small screens)
    const maxLabels = width < 440 ? 4 : 6;
    const stride = Math.max(1, Math.ceil(pts.length / maxLabels));
    pts.forEach((pt, idx) => {
      const isEdge = idx === 0 || idx === lastIdx;
      const showLabel = isEdge || (pt.shortLabel && idx % stride === 0 && idx < lastIdx - 0);
      const x = xAt(idx);
      if (showLabel) {
        const txt = createSvgEl('text', {
          x,
          y: height - 6,
          fill: idx === lastIdx ? '#F2F2F0' : '#94948E',
          'font-size': 11,
          'text-anchor': idx === 0 ? 'start' : idx === lastIdx ? 'end' : 'middle',
          'font-family': 'Archivo, system-ui, sans-serif'
        });
        txt.textContent = idx === lastIdx ? pt.label : pt.shortLabel || pt.label;
        svg.appendChild(txt);
      }

      // Interactive hover target
      const hit = createSvgEl('circle', {
        cx: x,
        cy: yAt(pt.value),
        r: 14,
        fill: 'transparent'
      });
      hit.style.cursor = 'crosshair';
      hit.addEventListener('mouseenter', () => {
        showChartTooltip(x, yAt(pt.value), pt.label, formatARS(pt.value), width);
      });
      hit.addEventListener('mouseleave', hideChartTooltip);
      svg.appendChild(hit);
    });
  }

  function drawStateTimelineChart(svg, probe, width, height) {
    const lanes = probe.stateLanes || ['Anterior', 'Actual'];
    const padL = width < 460 ? 78 : 96;
    const padR = 16;
    const padT = 20;
    const padB = 28;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const pts = probe.history;
    const xAt = (idx) =>
      pts.length === 1 ? padL + plotW / 2 : padL + (idx / (pts.length - 1)) * plotW;
    const yAt = (laneIdx) => {
      if (lanes.length === 1) return padT + plotH / 2;
      const ratio = laneIdx / (lanes.length - 1);
      return padT + plotH - ratio * plotH;
    };

    // Draw horizontal lane rules + labels
    lanes.forEach((laneLabel, i) => {
      const y = Math.round(yAt(i)) + 0.5;
      svg.appendChild(
        createSvgEl('line', {
          x1: padL,
          y1: y,
          x2: width - padR,
          y2: y,
          stroke: '#1F1F23',
          'stroke-width': 1
        })
      );
      const txt = createSvgEl('text', {
        x: padL - 10,
        y: y + 4,
        fill: '#94948E',
        'font-size': 11,
        'text-anchor': 'end',
        'font-family': 'Archivo, system-ui, sans-serif'
      });
      txt.textContent = laneLabel;
      svg.appendChild(txt);
    });

    const lastIdx = pts.length - 1;
    const changedLast = lastIdx >= 1 && pts[lastIdx].stateIdx !== pts[lastIdx - 1].stateIdx;

    let mainD = '';
    const mainEnd = changedLast ? lastIdx - 1 : lastIdx;
    for (let i = 0; i <= mainEnd; i++) {
      const x = xAt(i);
      const y = yAt(pts[i].stateIdx);
      if (i === 0) mainD = `M ${x.toFixed(1)} ${y.toFixed(1)}`;
      else mainD += ` H ${x.toFixed(1)} V ${y.toFixed(1)}`;
    }
    if (changedLast) {
      mainD += ` H ${xAt(lastIdx).toFixed(1)}`;
    }

    svg.appendChild(
      createSvgEl('path', {
        d: mainD,
        fill: 'none',
        stroke: '#E0961F',
        'stroke-width': 1.5,
        'stroke-linecap': 'square'
      })
    );

    if (changedLast) {
      const toneColor = probe.alertTone === 'negative' ? '#E85D71' : '#3EC27D';
      const xEnd = xAt(lastIdx);
      const yPrev = yAt(pts[lastIdx - 1].stateIdx);
      const yCurr = yAt(pts[lastIdx].stateIdx);
      svg.appendChild(
        createSvgEl('path', {
          d: `M ${xEnd.toFixed(1)} ${yPrev.toFixed(1)} V ${yCurr.toFixed(1)}`,
          fill: 'none',
          stroke: toneColor,
          'stroke-width': 2.25,
          'stroke-linecap': 'square'
        })
      );
      svg.appendChild(
        createSvgEl('rect', {
          x: (xEnd - 3.5).toFixed(1),
          y: (yCurr - 3.5).toFixed(1),
          width: 7,
          height: 7,
          fill: toneColor,
          stroke: '#111113',
          'stroke-width': 1
        })
      );
      const ann = createSvgEl('text', {
        x: xEnd - 10,
        y: Math.max(padT + 14, yCurr + (yCurr < padT + 20 ? 16 : -10)),
        fill: toneColor,
        'font-size': 11,
        'font-weight': 500,
        'text-anchor': 'end',
        'font-family': 'Archivo, system-ui, sans-serif'
      });
      ann.textContent = probe.annotation;
      svg.appendChild(ann);
    } else if (pts.length > 0) {
      const xEnd = xAt(lastIdx);
      const yEnd = yAt(pts[lastIdx].stateIdx);
      svg.appendChild(
        createSvgEl('rect', {
          x: (xEnd - 3).toFixed(1),
          y: (yEnd - 3).toFixed(1),
          width: 6,
          height: 6,
          fill: '#E0961F',
          stroke: '#111113',
          'stroke-width': 1
        })
      );
      const note = createSvgEl('text', {
        x: xEnd - 8,
        y: Math.max(padT + 14, yEnd - 10),
        fill: '#A8A8A3',
        'font-size': 11,
        'text-anchor': 'end',
        'font-family': 'Archivo, system-ui, sans-serif'
      });
      note.textContent = probe.annotation;
      svg.appendChild(note);
    }

    // Event nodes & X ticks
    pts.forEach((pt, idx) => {
      const x = xAt(idx);
      const y = yAt(pt.stateIdx);
      if (idx < lastIdx) {
        svg.appendChild(
          createSvgEl('rect', {
            x: (x - 2.5).toFixed(1),
            y: (y - 2.5).toFixed(1),
            width: 5,
            height: 5,
            fill: '#E0961F'
          })
        );
      }
      if (idx === 0 || idx === lastIdx || pt.shortLabel) {
        const txt = createSvgEl('text', {
          x,
          y: height - 6,
          fill: idx === lastIdx ? '#F2F2F0' : '#94948E',
          'font-size': 11,
          'text-anchor': idx === 0 ? 'start' : idx === lastIdx ? 'end' : 'middle',
          'font-family': 'Archivo, system-ui, sans-serif'
        });
        txt.textContent = idx === lastIdx ? pt.label : pt.shortLabel || pt.label;
        svg.appendChild(txt);
      }
      const hit = createSvgEl('circle', {
        cx: x,
        cy: y,
        r: 14,
        fill: 'transparent'
      });
      hit.style.cursor = 'crosshair';
      hit.addEventListener('mouseenter', () => {
        showChartTooltip(x, y, pt.label, pt.valueText, width);
      });
      hit.addEventListener('mouseleave', hideChartTooltip);
      svg.appendChild(hit);
    });
  }

  function showChartTooltip(x, y, time, val, plotWidth) {
    const clampedX = Math.max(58, Math.min(plotWidth - 58, x));
    const clampedY = Math.max(46, y);
    el.chartTooltip.style.left = `${clampedX}px`;
    el.chartTooltip.style.top = `${clampedY}px`;
    el.chartTooltip.innerHTML = `<span class="chart-tooltip-time">${escapeHtml(time)}</span><span class="chart-tooltip-val">${escapeHtml(val)}</span>`;
    el.chartTooltip.hidden = false;
  }

  function hideChartTooltip() {
    el.chartTooltip.hidden = true;
  }

  /* ---------- Rendering: Probes Table ---------- */
  function renderTable() {
    const filtered = getFilteredProbes();
    const isFiltering = state.view === 'alertas' || state.searchQuery.trim().length > 0;
    const cap = state.showAllRows || isFiltering ? filtered.length : 4;
    const visible = filtered.slice(0, cap);

    el.tableCount.textContent = isFiltering
      ? `${filtered.length} ${filtered.length === 1 ? 'resultado' : 'resultados'}`
      : `${visible.length} de ${filtered.length}`;

    if (isFiltering || filtered.length <= 4) {
      el.toggleRowsBtn.hidden = true;
    } else {
      el.toggleRowsBtn.hidden = false;
      el.toggleRowsBtn.textContent = state.showAllRows
        ? 'Mostrar 4'
        : `Ver todas · ${filtered.length}`;
    }

    if (visible.length === 0) {
      el.probesTbody.innerHTML = '';
      el.emptyTitle.textContent =
        state.view === 'alertas'
          ? 'No quedan alertas sin revisar.'
          : 'Sin coincidencias para la búsqueda.';
      el.tableEmpty.hidden = false;
      return;
    }

    el.tableEmpty.hidden = true;
    const html = visible
      .map((p) => {
        const isSelected = p.id === state.selectedProbeId;
        const deltaInfo = getDeltaDisplay(p);
        const pillClass = getPillToneClass(p);
        const valClass = p.kind === 'price' ? 'val-cell mono-val' : 'val-cell';
        const deltaClass = [
          'delta-cell',
          deltaInfo.isMono ? 'mono-val' : '',
          deltaInfo.tone === 'positive' ? 'is-positive' : '',
          deltaInfo.tone === 'negative' ? 'is-negative' : ''
        ]
          .filter(Boolean)
          .join(' ');
        return `
          <tr class="${isSelected ? 'is-selected' : ''}" data-probe-id="${escapeHtml(p.id)}" tabindex="0" aria-selected="${isSelected}">
            <td>
              <div class="probe-name-wrap">
                <span class="probe-name-text">${escapeHtml(p.name)}</span>
                <span class="probe-site">${escapeHtml(p.site)}</span>
              </div>
            </td>
            <td class="probe-cond">${escapeHtml(p.conditionLabel)}</td>
            <td class="col-num ${valClass}">${escapeHtml(p.currentDisplay)}</td>
            <td class="col-num ${deltaClass}">${escapeHtml(deltaInfo.text)}</td>
            <td class="col-state"><span class="state-pill ${pillClass}">${escapeHtml(p.statusLabel)}</span></td>
          </tr>
        `;
      })
      .join('');

    el.probesTbody.innerHTML = html;

    el.probesTbody.querySelectorAll('tr').forEach((row) => {
      const select = () => {
        state.selectedProbeId = row.dataset.probeId;
        const picked = getSelectedProbe();
        if (picked && picked.channels.length) {
          state.noticeChannel = picked.channels[0];
        }
        renderAll();
        if (window.innerWidth <= 640) {
          el.inspector.classList.add('is-mobile-open');
        }
      };
      row.addEventListener('click', select);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });
  }

  /* ---------- Rendering: Inspector ---------- */
  function renderInspector(probe) {
    if (!probe) return;
    el.inspTitle.textContent = probe.name;
    el.inspMeta.textContent = `${probe.site} · ${probe.frequency}`;
    el.inspMarkReadBtn.hidden = !probe.unreviewed;

    // Tabs active line
    el.inspTabs.forEach((btn) => {
      const active = btn.dataset.tab === state.inspectorTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    el.tabMira.hidden = state.inspectorTab !== 'mira';
    el.tabDiff.hidden = state.inspectorTab !== 'diff';
    el.tabAviso.hidden = state.inspectorTab !== 'aviso';

    // Tab 1: Mira DOM
    const readingClass = probe.kind === 'price' ? 'reticle-reading mono-val' : 'reticle-reading is-text';
    el.domPreviewFrame.innerHTML = `
      <div class="dom-mini-bar">
        <span class="dom-mini-site">${escapeHtml(probe.site)}</span>
        <span class="dom-mini-url" title="${escapeHtml(probe.url)}">${escapeHtml(probe.url)}</span>
      </div>
      <div class="dom-mini-context">
        <span class="dom-mini-heading">${escapeHtml(probe.contextHeading)}</span>
        <span class="dom-mini-muted">${escapeHtml(probe.contextSub)}</span>
        <div class="reticle-box">
          <span class="reticle-label">${escapeHtml(probe.reticleLabel)}</span>
          <span class="${readingClass}">${escapeHtml(probe.currentDisplay)}</span>
          <span class="reticle-target">${escapeHtml(probe.conditionLabel)}</span>
        </div>
      </div>
    `;

    el.miraMetaList.innerHTML = `
      <div class="meta-row"><dt>Regla activa</dt><dd>${escapeHtml(probe.conditionLabel)}</dd></div>
      <div class="meta-row"><dt>Frecuencia</dt><dd>${escapeHtml(probe.frequency)}</dd></div>
      <div class="meta-row"><dt>Canal</dt><dd>${escapeHtml(probe.channels.join(' + '))}</dd></div>
      <div class="meta-row"><dt>Selector</dt><dd class="selector-val" title="${escapeHtml(probe.selector)}">${escapeHtml(probe.selector)}</dd></div>
      <div class="meta-row"><dt>URL</dt><dd title="${escapeHtml(probe.url)}">${escapeHtml(probe.url)}</dd></div>
    `;

    // Tab 2: Diff
    const hasDiff = probe.currentDisplay !== probe.previousDisplay;
    const deltaInfo = getDeltaDisplay(probe);
    const isWorse = probe.alertTone === 'negative';

    if (hasDiff) {
      let variationLabel = deltaInfo.text;
      if (probe.kind === 'price' && probe.previousValue) {
        const pct = ((probe.delta / probe.previousValue) * 100).toFixed(1).replace('.', ',');
        variationLabel = `${deltaInfo.text} (${probe.delta > 0 ? '+' : ''}${pct}%)`;
      }
      el.diffPanelContent.innerHTML = `
        <div class="diff-box">
          <div class="diff-row is-before">
            <span class="diff-tag">Antes</span>
            <span class="diff-val-before ${probe.kind === 'price' ? 'mono-val' : ''}">${escapeHtml(probe.previousDisplay)}</span>
          </div>
          <div class="diff-row is-after ${isWorse ? 'is-worse' : ''}">
            <span class="diff-tag">Ahora</span>
            <span class="diff-val-after ${isWorse ? 'is-worse' : ''} ${probe.kind === 'price' ? 'mono-val' : ''}">${escapeHtml(probe.currentDisplay)}</span>
          </div>
        </div>
        <dl class="meta-list">
          <div class="meta-row"><dt>Detectado</dt><dd class="mono-val">${escapeHtml(probe.lastChangeTime)}</dd></div>
          <div class="meta-row"><dt>Variación</dt><dd class="${probe.kind === 'price' ? 'mono-val' : ''}">${escapeHtml(variationLabel)}</dd></div>
          <div class="meta-row"><dt>Chequeos previos</dt><dd>${probe.checks24h - 1} en 24 h</dd></div>
          <div class="meta-row"><dt>Confirmación</dt><dd>${escapeHtml(probe.confirmText)}</dd></div>
        </dl>
      `;
    } else {
      el.diffPanelContent.innerHTML = `
        <div class="diff-unchanged">
          <strong>Sin diferencias recientes</strong>
          <p>El contenido vigilado se mantuvo igual a la última lectura confirmada.</p>
        </div>
        <dl class="meta-list">
          <div class="meta-row"><dt>Valor actual</dt><dd class="${probe.kind === 'price' ? 'mono-val' : ''}">${escapeHtml(probe.currentDisplay)}</dd></div>
          <div class="meta-row"><dt>Última novedad</dt><dd>${escapeHtml(probe.lastChangeTime)}</dd></div>
          <div class="meta-row"><dt>Chequeos 24 h</dt><dd>${probe.checks24h}</dd></div>
          <div class="meta-row"><dt>Estado</dt><dd>${escapeHtml(probe.confirmText)}</dd></div>
        </dl>
      `;
    }

    // Tab 3: Aviso
    el.chanTabs.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.channel === state.noticeChannel);
    });
    el.noticePreview.innerHTML = buildNoticeMarkup(probe, state.noticeChannel);

    // Bottom Check Log (always 3 rows, zero panel-void)
    el.logTotalChecks.textContent = `${probe.checks24h} en 24 h`;
    el.recentChecksList.innerHTML = probe.recentChecks
      .slice(0, 3)
      .map(
        (item) => `
        <li class="log-item">
          <span class="log-time mono-val">${escapeHtml(item.time)}</span>
          <span class="log-val ${item.isMono ? 'mono-val' : ''}">${escapeHtml(item.reading)}</span>
          <span class="log-outcome ${item.tone === 'positive' ? 'is-positive' : item.tone === 'negative' ? 'is-negative' : ''}">${escapeHtml(item.outcome)}</span>
        </li>
      `
      )
      .join('');
  }

  function buildNoticeMarkup(probe, channel) {
    const dest = state.channels[channel].target;
    const hasDiff = probe.currentDisplay !== probe.previousDisplay;
    const deltaInfo = getDeltaDisplay(probe);
    const toneClass = !hasDiff
      ? 'is-neutral'
      : probe.alertTone === 'negative'
      ? 'is-worse'
      : '';
    const kvTone = !hasDiff ? '' : probe.alertTone === 'negative' ? 'is-negative' : 'is-positive';

    if (channel === 'Telegram') {
      return `
        <div class="notice-card">
          <div class="notice-head">
            <span class="notice-sender">Sonda Bot</span>
            <span class="notice-time mono-val">${escapeHtml(probe.lastChangeTime.replace('Hoy ', ''))}</span>
          </div>
          <p class="notice-body">
            <strong>${escapeHtml(probe.name)}</strong> en ${escapeHtml(probe.site)}<br>
            Regla: ${escapeHtml(probe.conditionLabel)}<br>
            Antes: ${escapeHtml(probe.previousDisplay)} · Ahora: <strong>${escapeHtml(probe.currentDisplay)}</strong>
          </p>
          <div class="notice-kv">
            <div><span>Destino</span><strong>${escapeHtml(dest)}</strong></div>
            <div><span>Diferencia</span><strong class="${kvTone} ${deltaInfo.isMono ? 'mono-val' : ''}">${escapeHtml(deltaInfo.text)}</strong></div>
          </div>
        </div>
      `;
    }

    if (channel === 'Discord') {
      return `
        <div class="notice-card is-discord ${toneClass}">
          <div class="notice-head">
            <span class="notice-sender">Sonda · ${escapeHtml(dest)}</span>
            <span class="notice-time mono-val">${escapeHtml(probe.lastChangeTime.replace('Hoy ', ''))}</span>
          </div>
          <div class="notice-subject">${escapeHtml(probe.name)} (${escapeHtml(probe.site)})</div>
          <div class="notice-kv">
            <div><span>Antes</span><strong>${escapeHtml(probe.previousDisplay)}</strong></div>
            <div><span>Ahora</span><strong class="${kvTone} ${probe.kind === 'price' ? 'mono-val' : ''}">${escapeHtml(probe.currentDisplay)}</strong></div>
          </div>
        </div>
      `;
    }

    return `
      <div class="notice-card">
        <div class="notice-head">
          <span class="notice-sender">De: alertas@sonda.app</span>
          <span class="notice-time">Email</span>
        </div>
        <div class="notice-subject">[Sonda] ${escapeHtml(probe.name)}: ${escapeHtml(probe.currentDisplay)}</div>
        <p class="notice-body">
          Para: ${escapeHtml(dest)}<br>
          Detectamos lectura en <strong>${escapeHtml(probe.url)}</strong> (${escapeHtml(probe.conditionLabel)}).
          Valor previo: ${escapeHtml(probe.previousDisplay)}.
        </p>
      </div>
    `;
  }

  /* ---------- Rendering: Channels Inline View ---------- */
  function renderChannelsView() {
    const channelKeys = Object.keys(state.channels);
    const activeCount = channelKeys.filter((k) => state.channels[k].enabled).length;
    el.channelsSummary.textContent = `${activeCount} de ${channelKeys.length} destinos activos · entrega instantánea sin ruido`;

    el.channelsGrid.innerHTML = channelKeys
      .map((key) => {
        const ch = state.channels[key];
        return `
          <article class="channel-card">
            <div class="channel-card-head">
              <span class="channel-card-title">${escapeHtml(ch.name)}</span>
              <label class="channel-toggle">
                <input type="checkbox" data-toggle-channel="${escapeHtml(key)}" ${ch.enabled ? 'checked' : ''}>
                <span>${ch.enabled ? 'Activo' : 'Pausado'}</span>
              </label>
            </div>
            <p class="channel-desc">${escapeHtml(ch.desc)}</p>
            <div class="form-group">
              <label for="chan-input-${escapeHtml(key)}">${escapeHtml(ch.fieldLabel)}</label>
              <input id="chan-input-${escapeHtml(key)}" type="text" data-target-channel="${escapeHtml(key)}" value="${escapeHtml(ch.target)}">
            </div>
            <div class="channel-actions">
              <span class="channel-status ${ch.enabled ? '' : 'is-off'}">${ch.enabled ? 'Listo para enviar' : 'Sin envíos'}</span>
              <button class="btn-subtle" type="button" data-test-channel="${escapeHtml(key)}">Enviar prueba</button>
            </div>
          </article>
        `;
      })
      .join('');

    el.channelsGrid.querySelectorAll('[data-toggle-channel]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const key = chk.dataset.toggleChannel;
        state.channels[key].enabled = chk.checked;
        renderChannelsView();
        showToast(
          `${key} ${chk.checked ? 'activado' : 'pausado'}`,
          chk.checked ? `Entregas hacia ${state.channels[key].target}.` : 'Las sondas seguirán registrando en el historial.'
        );
      });
    });

    el.channelsGrid.querySelectorAll('[data-target-channel]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const key = inp.dataset.targetChannel;
        state.channels[key].target = inp.value;
      });
    });

    el.channelsGrid.querySelectorAll('[data-test-channel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.testChannel;
        const ch = state.channels[key];
        showToast(
          `Prueba simulada · ${key}`,
          `Mensaje de verificación dirigido a ${ch.target} (sin envío externo).`,
          'positive'
        );
      });
    });
  }

  /* ---------- Toasts ---------- */
  function showToast(title, body, tone = 'neutral') {
    const node = document.createElement('div');
    node.className = `toast is-entering ${tone === 'positive' ? 'is-positive' : tone === 'negative' ? 'is-negative' : ''}`;
    node.innerHTML = `<span class="toast-title">${escapeHtml(title)}</span><span class="toast-body">${escapeHtml(body)}</span>`;
    el.toastStack.appendChild(node);

    requestAnimationFrame(() => {
      node.classList.remove('is-entering');
    });

    setTimeout(() => {
      node.classList.add('is-entering');
      setTimeout(() => node.remove(), 220);
    }, 3800);
  }

  /* ---------- Actions ---------- */
  function simulateSelectedProbe() {
    const probe = getSelectedProbe();
    if (!probe) return;

    const timeNow = nextClockTime();
    probe.simStep += 1;
    probe.checks24h += 1;
    probe.unreviewed = true;
    probe.status = 'alerta';
    probe.statusLabel = 'Sin revisar';
    probe.lastChangeTime = `Hoy ${timeNow}`;

    let toastMsg = '';
    if (probe.kind === 'price') {
      const oldVal = probe.currentValue;
      let newVal;
      if (probe.id === 'monitor-lg' && probe.simStep === 1) {
        newVal = 234900;
      } else if (probe.simStep % 2 === 1) {
        const stepDrop = probe.id === 'rtx-4060' ? 15500 : Math.max(8500, Math.round(oldVal * 0.08 / 500) * 500);
        newVal = Math.max(10000, oldVal - stepDrop);
      } else {
        const stepRise = probe.id === 'rtx-4060' ? 24500 : Math.max(9500, Math.round(oldVal * 0.09 / 500) * 500);
        newVal = oldVal + stepRise;
      }
      probe.previousValue = oldVal;
      probe.currentValue = newVal;
      probe.delta = newVal - oldVal;
      probe.previousDisplay = formatARS(oldVal);
      probe.currentDisplay = formatARS(newVal);

      const goodMove = probe.ruleType === 'gt' ? probe.delta > 0 : probe.delta < 0;
      probe.alertTone = goodMove ? 'positive' : 'negative';

      const crossed =
        probe.threshold !== null &&
        ((probe.ruleType === 'lt' && newVal < probe.threshold) ||
          (probe.ruleType === 'gt' && newVal > probe.threshold));

      probe.annotation = `${formatSignedARS(probe.delta)} · ${crossed ? 'Umbral cruzado' : 'Cambio detectado'}`;
      probe.confirmText = 'Simulación local aplicada';
      probe.history.push({ label: `Hoy ${timeNow}`, shortLabel: '', value: newVal });
      if (probe.history.length > 9) probe.history.shift();
      probe.recentChecks.unshift({
        time: timeNow,
        reading: probe.currentDisplay,
        outcome: crossed ? 'Umbral cruzado' : 'Variación',
        tone: probe.alertTone,
        isMono: true
      });
      toastMsg = `${probe.name}: ${probe.previousDisplay} -> ${probe.currentDisplay} (${formatSignedARS(probe.delta)})`;
    } else {
      const prevText = probe.currentDisplay;
      let nextText = 'Actualizado';
      let nextIdx = (probe.stateLanes ? probe.stateLanes.length - 1 : 1);

      if (probe.id === 'acta-alg2') {
        nextText = probe.simStep % 2 === 1 ? 'Aprobado (9)' : 'En revisión';
        nextIdx = probe.simStep % 2 === 1 ? 2 : 1;
        probe.alertTone = probe.simStep % 2 === 1 ? 'positive' : 'negative';
      } else if (probe.id === 'turnos-pilar') {
        nextText = probe.simStep % 2 === 1 ? '2 cupos disponibles' : '0 cupos';
        nextIdx = probe.simStep % 2 === 1 ? 1 : 0;
        probe.alertTone = probe.simStep % 2 === 1 ? 'positive' : 'negative';
      } else if (probe.id === 'boletin-becas') {
        nextText = `Resolución ${47 + probe.simStep}/2026`;
        nextIdx = 1;
        probe.alertTone = 'positive';
      } else {
        nextText = probe.simStep % 2 === 1 ? (probe.simulatedValue || 'Actualizado') : probe.previousDisplay;
        nextIdx = probe.simStep % 2 === 1 ? (probe.stateLanes ? probe.stateLanes.length - 1 : 1) : 0;
        probe.alertTone = probe.simStep % 2 === 1 ? 'positive' : 'negative';
      }

      probe.previousDisplay = prevText;
      probe.currentDisplay = nextText;
      probe.annotation = `${nextText} · Hoy ${timeNow}`;
      probe.confirmText = 'Simulación local aplicada';
      probe.history.push({ label: `Hoy ${timeNow}`, shortLabel: '', stateIdx: nextIdx, valueText: nextText });
      if (probe.history.length > 8) probe.history.shift();
      probe.recentChecks.unshift({
        time: timeNow,
        reading: nextText,
        outcome: probe.alertTone === 'positive' ? 'Coincide regla' : 'Cambió estado',
        tone: probe.alertTone,
        isMono: false
      });
      toastMsg = `${probe.name}: "${prevText}" -> "${nextText}"`;
    }

    const activeChannel = probe.channels[0] || 'Telegram';
    const dest = state.channels[activeChannel]?.target || activeChannel;
    renderAll();
    showToast(
      `Aviso ${activeChannel} · ${dest}`,
      toastMsg,
      probe.alertTone === 'negative' ? 'negative' : 'positive'
    );
  }

  function runCheckAll() {
    el.checkAllBtn.classList.add('is-running');
    el.checkAllBtn.disabled = true;
    const t = nextClockTime();
    setTimeout(() => {
      state.probes.forEach((p) => {
        p.checks24h += 1;
        p.recentChecks.unshift({
          time: t,
          reading: p.currentDisplay,
          outcome: p.status === 'sin-cupos' ? 'Sin cupos' : 'Lectura OK',
          tone: 'neutral',
          isMono: p.kind === 'price'
        });
      });
      el.checkAllBtn.classList.remove('is-running');
      el.checkAllBtn.disabled = false;
      renderAll();
      showToast(
        `${state.probes.length} sondas chequeadas`,
        `Lectura completada a las ${t} · 0 errores`,
        'positive'
      );
    }, 480);
  }

  function markProbeReviewed(probe) {
    if (!probe || !probe.unreviewed) return;
    probe.unreviewed = false;
    probe.status = probe.id === 'turnos-pilar' && probe.currentDisplay === '0 cupos' ? 'sin-cupos' : 'vigilando';
    probe.statusLabel = probe.status === 'sin-cupos' ? 'Sin cupos' : 'Vigilando';
    renderAll();
    showToast('Alerta revisada', `${probe.name} vuelve a vigilancia normal.`);
  }

  function markAllReviewed() {
    state.probes.forEach((p) => {
      if (p.unreviewed) {
        p.unreviewed = false;
        p.status = p.id === 'turnos-pilar' && p.currentDisplay === '0 cupos' ? 'sin-cupos' : 'vigilando';
        p.statusLabel = p.status === 'sin-cupos' ? 'Sin cupos' : 'Vigilando';
      }
    });
    renderAll();
    showToast('Todo revisado', 'No quedan alertas pendientes en la bandeja.');
  }

  /* ---------- Modal: Colocar Mira No-Code ---------- */
  function openModal() {
    state.modalOpen = true;
    state.pickedItem = null;
    el.pickerModal.hidden = false;
    el.pickerModal.setAttribute('aria-hidden', 'false');
    el.formError.hidden = true;
    el.probeNameInput.value = '';
    el.probeRuleValue.value = '';
    el.probeRuleValue.disabled = false;
    el.pickedValueText.textContent = 'Ninguno todavía';
    el.pickedSelectorText.textContent = 'Hacé clic en el sitio de la izquierda';
    el.pickerStateHint.textContent = 'Elegí un elemento';
    el.lockedReticle.hidden = true;
    el.hoverReticle.hidden = true;
    renderMockSite(state.modalSite);
    renderChromeAndKPIs(computeMetrics());
  }

  function closeModal() {
    state.modalOpen = false;
    el.pickerModal.hidden = true;
    el.pickerModal.setAttribute('aria-hidden', 'true');
    el.hoverReticle.hidden = true;
    renderChromeAndKPIs(computeMetrics());
  }

  function positionReticle(reticleEl, tagEl, targetEl, labelText) {
    const vpRect = el.mockViewport.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();
    const pad = 3;
    reticleEl.style.left = `${tRect.left - vpRect.left - pad}px`;
    reticleEl.style.top = `${tRect.top - vpRect.top - pad}px`;
    reticleEl.style.width = `${tRect.width + pad * 2}px`;
    reticleEl.style.height = `${tRect.height + pad * 2}px`;
    tagEl.textContent = labelText;
    reticleEl.hidden = false;
  }

  function renderMockSite(siteId) {
    const site = MOCK_SITES[siteId];
    state.modalSite = siteId;
    state.pickedItem = null;
    el.lockedReticle.hidden = true;
    el.hoverReticle.hidden = true;
    el.pickerStateHint.textContent = 'Elegí un elemento';
    el.mockBrowserUrl.textContent = site.url;

    el.siteTabs.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.site === siteId);
    });

    el.mockPageContent.innerHTML = `
      <div class="mock-site-head">
        <span class="mock-site-brand">${escapeHtml(site.brand)}</span>
        <span class="mock-site-nav">${escapeHtml(site.nav)}</span>
      </div>
      <div class="mock-grid">
        ${site.items
          .map(
            (item) => `
          <div class="mock-item-card">
            <div class="mock-item-info">
              <span class="mock-item-title">${escapeHtml(item.title)}</span>
              <span class="mock-item-sub">${escapeHtml(item.sub)}</span>
            </div>
            <button type="button" class="pickable ${item.kind === 'price' ? 'mono-val' : ''}" data-pick-id="${escapeHtml(item.id)}">${escapeHtml(item.valueText)}</button>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    el.mockPageContent.querySelectorAll('.pickable').forEach((btn) => {
      const item = site.items.find((x) => x.id === btn.dataset.pickId);
      btn.addEventListener('mouseenter', () => {
        positionReticle(el.hoverReticle, el.hoverReticleTag, btn, item.label);
      });
      btn.addEventListener('mouseleave', () => {
        el.hoverReticle.hidden = true;
      });
      btn.addEventListener('click', () => {
        el.mockPageContent.querySelectorAll('.pickable').forEach((b) => b.classList.remove('is-picked'));
        btn.classList.add('is-picked');
        state.pickedItem = { ...item, siteName: site.siteName, siteUrl: site.url };
        positionReticle(el.lockedReticle, el.lockedReticleTag, btn, `Mira fijada · ${item.label}`);
        el.pickerStateHint.textContent = 'Mira fijada';
        el.formError.hidden = true;

        el.pickedValueText.textContent = `${item.title} (${item.valueText})`;
        el.pickedSelectorText.textContent = item.selector;
        el.probeNameInput.value = item.title;
        el.probeRuleType.value = item.suggestedRule;
        el.probeRuleValue.value = item.suggestedTarget || '';
        el.probeRuleValue.disabled = item.suggestedRule === 'any';
      });
    });
  }

  function handleCreateProbe(e) {
    e.preventDefault();
    if (!state.pickedItem) {
      el.formError.textContent = 'Tocá un elemento de la página para fijar la mira.';
      el.formError.hidden = false;
      return;
    }

    const name = el.probeNameInput.value.trim();
    if (!name) {
      el.formError.textContent = 'Ingresá un nombre corto para identificar la sonda.';
      el.formError.hidden = false;
      return;
    }

    const ruleType = el.probeRuleType.value;
    const ruleRaw = el.probeRuleValue.value.trim();
    const freq = el.probeFreq.value;
    const channel = el.probeChannel.value;
    const item = state.pickedItem;
    const timeNow = nextClockTime();

    let isPrice = item.kind === 'price';
    let threshold = null;
    let conditionLabel = 'cualquier cambio';
    let targetText = '';

    if (ruleType === 'lt' || ruleType === 'gt') {
      const parsed = parseARSInput(ruleRaw);
      if (parsed) {
        threshold = parsed;
        conditionLabel = `${ruleType === 'lt' ? '<' : '>'} ${formatARS(parsed)}`;
      } else {
        conditionLabel = 'cualquier cambio';
      }
    } else if (ruleType === 'contains') {
      targetText = ruleRaw || 'disponible';
      conditionLabel = `contiene "${targetText}"`;
      isPrice = false;
    }

    const newProbe = {
      id: `sonda-${Date.now()}`,
      name,
      site: item.siteName,
      url: item.siteUrl,
      kind: isPrice ? 'price' : 'text',
      conditionLabel,
      ruleType,
      threshold,
      targetText,
      currentValue: isPrice ? item.numericValue : null,
      previousValue: isPrice ? item.numericValue : null,
      delta: isPrice ? 0 : null,
      currentDisplay: item.valueText,
      previousDisplay: item.valueText,
      status: 'vigilando',
      statusLabel: 'Vigilando',
      unreviewed: false,
      alertTone: 'neutral',
      hasError: false,
      checks24h: 1,
      channels: [channel],
      frequency: freq,
      reticleLabel: item.label,
      selector: item.selector,
      contextHeading: item.title,
      contextSub: item.sub,
      lastChangeTime: `Hoy ${timeNow}`,
      annotation: 'Lectura inicial guardada',
      confirmText: 'Sonda recién creada',
      simStep: 0,
      simulatedValue: item.simulatedValue || 'Actualizado',
      stateLanes: item.suggestedStates || [item.valueText, 'Actualizado'],
      history: isPrice
        ? [
            { label: 'Hoy', shortLabel: 'Inicio', value: item.numericValue },
            { label: `Hoy ${timeNow}`, shortLabel: `Hoy ${timeNow}`, value: item.numericValue }
          ]
        : [
            { label: 'Inicio', shortLabel: 'Inicio', stateIdx: 0, valueText: item.valueText },
            { label: `Hoy ${timeNow}`, shortLabel: 'Hoy', stateIdx: 0, valueText: item.valueText }
          ],
      recentChecks: [
        { time: timeNow, reading: item.valueText, outcome: 'Lectura inicial', tone: 'neutral', isMono: isPrice },
        { time: timeNow, reading: 'Mira activa', outcome: 'Selector OK', tone: 'neutral', isMono: false },
        { time: timeNow, reading: freq, outcome: 'Programada', tone: 'neutral', isMono: false }
      ]
    };

    state.probes.unshift(newProbe);
    state.selectedProbeId = newProbe.id;
    state.view = 'sondas';
    state.searchQuery = '';
    el.searchInput.value = '';
    el.clearSearchBtn.hidden = true;
    state.noticeChannel = channel;

    closeModal();
    renderAll();
    showToast(
      `Sonda creada · ${freq}`,
      `Vigilando "${name}" en ${item.siteName} hacia ${channel}.`,
      'positive'
    );
  }

  /* ---------- Full Render ---------- */
  function renderAll() {
    const metrics = validateState(false);
    renderChromeAndKPIs(metrics);
    if (state.view === 'canales') {
      renderChannelsView();
    } else {
      renderTable();
      const selected = getSelectedProbe();
      renderStepChart(selected);
      renderInspector(selected);
    }
  }

  /* ---------- Event Listeners ---------- */
  el.railButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.view;
      if (target === 'simulador') {
        openModal();
        return;
      }
      state.view = target;
      el.inspector.classList.remove('is-mobile-open');
      renderAll();
    });
  });

  el.brandHome.addEventListener('click', (e) => {
    e.preventDefault();
    state.view = 'sondas';
    state.searchQuery = '';
    el.searchInput.value = '';
    el.clearSearchBtn.hidden = true;
    renderAll();
  });

  el.searchInput.addEventListener('input', () => {
    state.searchQuery = el.searchInput.value;
    el.clearSearchBtn.hidden = !state.searchQuery;
    if (state.view === 'canales') state.view = 'sondas';
    renderAll();
  });

  el.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    el.searchInput.value = '';
    el.clearSearchBtn.hidden = true;
    renderAll();
    el.searchInput.focus();
  });

  el.emptyResetBtn.addEventListener('click', () => {
    state.view = 'sondas';
    state.searchQuery = '';
    el.searchInput.value = '';
    el.clearSearchBtn.hidden = true;
    renderAll();
  });

  el.toggleRowsBtn.addEventListener('click', () => {
    state.showAllRows = !state.showAllRows;
    renderTable();
  });

  el.checkAllBtn.addEventListener('click', runCheckAll);
  el.newProbeBtn.addEventListener('click', openModal);
  el.markAllReadBtn.addEventListener('click', markAllReviewed);
  el.inspMarkReadBtn.addEventListener('click', () => markProbeReviewed(getSelectedProbe()));
  el.simulateBtn.addEventListener('click', simulateSelectedProbe);

  el.mobileBackBtn.addEventListener('click', () => {
    el.inspector.classList.remove('is-mobile-open');
  });

  el.inspTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.inspectorTab = btn.dataset.tab;
      renderInspector(getSelectedProbe());
    });
  });

  el.chanTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.noticeChannel = btn.dataset.channel;
      renderInspector(getSelectedProbe());
    });
  });

  el.editChannelLink.addEventListener('click', () => {
    state.view = 'canales';
    el.inspector.classList.remove('is-mobile-open');
    renderAll();
  });

  // Modal events
  el.closeModalBtn.addEventListener('click', closeModal);
  el.cancelModalBtn.addEventListener('click', closeModal);
  el.pickerModal.addEventListener('click', (e) => {
    if (e.target === el.pickerModal) closeModal();
  });

  el.siteTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      renderMockSite(btn.dataset.site);
    });
  });

  el.probeRuleType.addEventListener('change', () => {
    el.probeRuleValue.disabled = el.probeRuleType.value === 'any';
  });

  el.createProbeForm.addEventListener('submit', handleCreateProbe);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.modalOpen) {
      closeModal();
    }
  });

  // Resize observer keeps SVG step-chart crisp at every viewport width
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      if (state.view !== 'canales') {
        renderStepChart(getSelectedProbe());
      }
      if (state.modalOpen && state.pickedItem) {
        const activeBtn = el.mockPageContent.querySelector('.pickable.is-picked');
        if (activeBtn) {
          positionReticle(
            el.lockedReticle,
            el.lockedReticleTag,
            activeBtn,
            `Mira fijada · ${state.pickedItem.label}`
          );
        }
      }
    });
    ro.observe(el.chartWrap);
  }

  /* ---------- Boot ---------- */
  validateState(true);
  renderAll();
})();
