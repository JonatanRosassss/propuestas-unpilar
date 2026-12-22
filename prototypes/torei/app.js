(() => {
  'use strict';

  const ROOM_LABEL = 'Aula 304';
  const ACCENT_HEX = '#1B56B8';
  const CHAR_POOL = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const DEFAULT_TTL_SECONDS = 3600;
  const INITIAL_REMAINING_SECONDS = 42 * 60 + 18; // 42:18

  // Distinct pale avatar palettes separated by >= 60 deg hue
  const PEER_PALETTES = [
    { bg: '#DCE8F7', ink: '#1B498A' }, // ~215 deg
    { bg: '#DCEFE5', ink: '#17593A' }, // ~148 deg
    { bg: '#F8EAD6', ink: '#7A4A0B' }, // ~34 deg
    { bg: '#F6E1E5', ink: '#7D2234' }, // ~348 deg
    { bg: '#E3EEF0', ink: '#1B5763' }  // ~190 deg
  ];

  // Parse URL params (?room=M4RT&peer=Sofi)
  const params = new URLSearchParams(window.location.search);
  const hasExplicitRoom = params.has('room');
  const initialRoomParam = (params.get('room') || 'M4RT').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'M4RT';
  const peerParamRaw = (params.get('peer') || '').trim();
  let isHostTab = !peerParamRaw;
  let localPeerName = isHostTab ? 'Vos (host)' : peerParamRaw.slice(0, 20);
  let localShortName = isHostTab ? 'Vos' : localPeerName;
  let inLobby = !hasExplicitRoom;
  const tabId = `tab-${Math.random().toString(36).slice(2, 9)}`;

  function makeInitialClips() {
    return [
      {
        id: 'clip-1',
        author: 'Vos',
        kind: 'code',
        label: 'JS · Algoritmos II',
        time: 'hace 4 min',
        content: [
          'function buscarEnHash(tabla, clave) {',
          '  let idx = hash(clave) % tabla.length;',
          '  while (tabla[idx] !== null) {',
          '    if (tabla[idx].k === clave) return idx;',
          '    idx = (idx + 1) % tabla.length;',
          '  } return -1;',
          '}'
        ].join('\n')
      },
      {
        id: 'clip-2',
        author: 'Sofi',
        kind: 'url',
        label: 'Enlace',
        time: 'hace 9 min',
        content: 'https://campus.unpilar.edu.ar/alg2/tp3-tablas-hash'
      },
      {
        id: 'clip-3',
        author: 'Mati',
        kind: 'text',
        label: 'Apunte',
        time: 'hace 14 min',
        content: 'Entrega viernes 23:59 con 3 casos de colisión probados en casos_prueba_hash.json. Sin librerías externas.'
      }
    ];
  }

  function makeInitialFiles() {
    // Exact sum: 921600 + 614400 + 307200 = 1843200 bytes (1,8 MB SI)
    return [
      {
        id: 'file-1',
        name: 'tp3_algoritmos_enunciado.pdf',
        author: 'Vos',
        type: 'PDF',
        sizeBytes: 921600,
        mime: 'application/pdf',
        virtual: true
      },
      {
        id: 'file-2',
        name: 'pizarron_clase04.png',
        author: 'Sofi',
        type: 'PNG',
        sizeBytes: 614400,
        mime: 'image/png',
        virtual: true
      },
      {
        id: 'file-3',
        name: 'casos_prueba_hash.json',
        author: 'Mati',
        type: 'JSON',
        sizeBytes: 307200,
        mime: 'application/json',
        virtual: true
      }
    ];
  }

  function makeInitialPeers() {
    const base = [
      { id: 'peer-host', name: 'Vos (host)', initial: 'V', paletteIdx: 0, online: true, isSelf: isHostTab },
      { id: 'peer-sofi', name: 'Sofi', initial: 'S', paletteIdx: 1, online: true, isSelf: localPeerName === 'Sofi' },
      { id: 'peer-mati', name: 'Mati', initial: 'M', paletteIdx: 2, online: true, isSelf: localPeerName === 'Mati' }
    ];
    if (!isHostTab && localPeerName !== 'Sofi' && localPeerName !== 'Mati') {
      base.push({
        id: `peer-${tabId}`,
        name: localPeerName,
        initial: localPeerName[0].toUpperCase(),
        paletteIdx: 3,
        online: true,
        isSelf: true
      });
    }
    return base;
  }

  // Starter annotations drawn in cobalt #1B56B8 in image-space (0..1)
  function makeInitialStrokes() {
    return [
      {
        id: 'st-1',
        tool: 'circle',
        width: 3,
        color: ACCENT_HEX,
        x0: 0.088,
        y0: 0.476,
        x1: 0.415,
        y1: 0.544
      },
      {
        id: 'st-2',
        tool: 'arrow',
        width: 3,
        color: ACCENT_HEX,
        x0: 0.422,
        y0: 0.514,
        x1: 0.630,
        y1: 0.592
      },
      {
        id: 'st-3',
        tool: 'pen',
        width: 3,
        color: ACCENT_HEX,
        points: [
          { x: 0.112, y: 0.625 },
          { x: 0.175, y: 0.627 },
          { x: 0.240, y: 0.623 },
          { x: 0.305, y: 0.626 },
          { x: 0.365, y: 0.622 }
        ]
      }
    ];
  }

  // Application state
  const state = {
    roomCode: initialRoomParam,
    roomLabel: ROOM_LABEL,
    ttlMode: '3600', // '900' | '3600' | 'session'
    ttlTotal: DEFAULT_TTL_SECONDS,
    ttlRemaining: INITIAL_REMAINING_SECONDS,
    destroyed: false,
    destroyReason: '',
    destroyStamp: '',
    purgedSummary: null,
    activeTool: 'pen',
    strokeWidth: 3.5,
    captureLabel: 'Captura precargada',
    customBgDataUrl: null,
    activeMobileTab: 'clips',
    clips: makeInitialClips(),
    files: makeInitialFiles(),
    peers: makeInitialPeers(),
    strokes: makeInitialStrokes()
  };

  // Non-serializable blob store for uploaded user files
  const fileBlobs = new Map();

  // DOM references
  const dom = {
    crumbRoom: document.getElementById('crumbRoom'),
    crumbCode: document.getElementById('crumbCode'),
    mobileQrCode: document.getElementById('mobileQrCode'),
    btnOpenTab: document.getElementById('btnOpenTab'),
    btnCopyLink: document.getElementById('btnCopyLink'),
    btnMobileQr: document.getElementById('btnMobileQr'),

    railStatus: document.getElementById('railStatus'),
    railStatusDot: document.getElementById('railStatusDot'),
    railStatusText: document.getElementById('railStatusText'),
    railRoomCode: document.getElementById('railRoomCode'),
    btnExpandQr: document.getElementById('btnExpandQr'),
    railQr: document.getElementById('railQr'),
    railFuseTrack: document.getElementById('railFuseTrack'),
    railFuseFill: document.getElementById('railFuseFill'),
    railFuseCaption: document.getElementById('railFuseCaption'),
    railTimer: document.getElementById('railTimer'),
    railTtlGroup: document.getElementById('railTtlGroup'),
    railPeerCount: document.getElementById('railPeerCount'),
    railPeerList: document.getElementById('railPeerList'),
    btnDestroyInit: document.getElementById('btnDestroyInit'),
    railDestroyConfirm: document.getElementById('railDestroyConfirm'),
    btnDestroyYes: document.getElementById('btnDestroyYes'),
    btnDestroyNo: document.getElementById('btnDestroyNo'),

    mobileTabs: document.getElementById('mobileTabs'),
    mobCountClips: document.getElementById('mobCountClips'),
    mobCountFiles: document.getElementById('mobCountFiles'),

    sheetActive: document.getElementById('sheetActive'),
    sheetDestroyed: document.getElementById('sheetDestroyed'),
    sheetTitle: document.getElementById('sheetTitle'),
    sheetSummary: document.getElementById('sheetSummary'),
    peerIdentityLabel: document.getElementById('peerIdentityLabel'),

    clipCountPill: document.getElementById('clipCountPill'),
    clipForm: document.getElementById('clipForm'),
    clipInput: document.getElementById('clipInput'),
    clipList: document.getElementById('clipList'),

    canvasStage: document.getElementById('canvasStage'),
    canvas: document.getElementById('boardCanvas'),
    canvasDropOverlay: document.getElementById('canvasDropOverlay'),
    boardStatus: document.getElementById('boardStatus'),
    btnUndo: document.getElementById('btnUndo'),
    btnClearBoard: document.getElementById('btnClearBoard'),
    btnChangeCapture: document.getElementById('btnChangeCapture'),
    bgFileInput: document.getElementById('bgFileInput'),
    btnCopyImage: document.getElementById('btnCopyImage'),

    filesMetaPill: document.getElementById('filesMetaPill'),
    fileDropzone: document.getElementById('fileDropzone'),
    fileInput: document.getElementById('fileInput'),
    btnPickFiles: document.getElementById('btnPickFiles'),
    filesTableBody: document.getElementById('filesTableBody'),
    filesTotalCell: document.getElementById('filesTotalCell'),
    filesCountCell: document.getElementById('filesCountCell'),
    tfootLabel: document.querySelector('.tfoot-label'),

    receiptTime: document.getElementById('receiptTime'),
    receiptTitle: document.getElementById('receiptTitle'),
    receiptFiles: document.getElementById('receiptFiles'),
    receiptBoard: document.getElementById('receiptBoard'),
    receiptCodeState: document.getElementById('receiptCodeState'),
    receiptReason: document.getElementById('receiptReason'),
    btnNewRoom: document.getElementById('btnNewRoom'),

    mobileDrawer: document.getElementById('mobileDrawer'),
    drawerRoomCode: document.getElementById('drawerRoomCode'),
    drawerQr: document.getElementById('drawerQr'),
    drawerFuseCaption: document.getElementById('drawerFuseCaption'),
    drawerTimer: document.getElementById('drawerTimer'),
    drawerFuseFill: document.getElementById('drawerFuseFill'),
    drawerTtlGroup: document.getElementById('drawerTtlGroup'),
    drawerPeerCount: document.getElementById('drawerPeerCount'),
    drawerPeerList: document.getElementById('drawerPeerList'),
    btnCloseDrawer: document.getElementById('btnCloseDrawer'),
    btnDrawerOpenTab: document.getElementById('btnDrawerOpenTab'),
    btnDrawerDestroyInit: document.getElementById('btnDrawerDestroyInit'),
    drawerDestroyConfirm: document.getElementById('drawerDestroyConfirm'),
    btnDrawerDestroyYes: document.getElementById('btnDrawerDestroyYes'),
    btnDrawerDestroyNo: document.getElementById('btnDrawerDestroyNo'),

    qrModal: document.getElementById('qrModal'),
    qrModalTitle: document.getElementById('qrModalTitle'),
    modalQr: document.getElementById('modalQr'),
    modalRoomCode: document.getElementById('modalRoomCode'),
    modalUrlPreview: document.getElementById('modalUrlPreview'),
    btnCloseQrModal: document.getElementById('btnCloseQrModal'),
    btnModalCopyLink: document.getElementById('btnModalCopyLink'),

    toast: document.getElementById('toast'),

    brandHomeLink: document.getElementById('brandHomeLink'),
    topbarBreadcrumb: document.getElementById('topbarBreadcrumb'),
    topbarRoomActions: document.getElementById('topbarRoomActions'),
    btnBackToLobby: document.getElementById('btnBackToLobby'),
    toreiLobby: document.getElementById('toreiLobby'),
    lobbyHomeView: document.getElementById('lobbyHomeView'),
    lobbyJoinView: document.getElementById('lobbyJoinView'),
    btnLobbyCreate: document.getElementById('btnLobbyCreate'),
    btnLobbyJoin: document.getElementById('btnLobbyJoin'),
    btnLobbyBack: document.getElementById('btnLobbyBack'),
    qrScannerViewport: document.getElementById('qrScannerViewport'),
    scannerStatusText: document.getElementById('scannerStatusText'),
    btnSimulateQrScan: document.getElementById('btnSimulateQrScan'),
    btnSimulateQrScanLabel: document.getElementById('btnSimulateQrScanLabel'),
    joinCodeForm: document.getElementById('joinCodeForm'),
    joinCodeInput: document.getElementById('joinCodeInput'),
    joinPeerNameInput: document.getElementById('joinPeerNameInput'),
    btnQuickFillM4RT: document.getElementById('btnQuickFillM4RT'),
    joinCodeError: document.getElementById('joinCodeError'),
    workspaceFrame: document.getElementById('workspaceFrame')
  };

  // Integrity helpers (SI decimal units: 1 KB = 1000 B, 1 MB = 1000000 B)
  function getTotalBytes() {
    return state.files.reduce((sum, f) => sum + Number(f.sizeBytes || 0), 0);
  }

  function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    if (bytes >= 1000000) {
      return `${(bytes / 1000000).toFixed(1).replace('.', ',')} MB`;
    }
    if (bytes >= 1000) {
      return `${(bytes / 1000).toFixed(1).replace('.', ',')} KB`;
    }
    return `${bytes} B`;
  }

  function formatClock(totalSeconds) {
    const clamped = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    const mm = String(mins).padStart(2, '0'); // taste-skill-ignore
    const ss = String(secs).padStart(2, '0'); // taste-skill-ignore
    return `${mm}:${ss}`;
  }

  function formatNowClock() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0'); // taste-skill-ignore
    const mm = String(d.getMinutes()).padStart(2, '0'); // taste-skill-ignore
    const ss = String(d.getSeconds()).padStart(2, '0'); // taste-skill-ignore
    return `${hh}:${mm}:${ss}`;
  }

  function runAssertions(context) {
    const sumBytes = state.files.reduce((acc, f) => acc + f.sizeBytes, 0);
    console.assert(sumBytes === getTotalBytes(), `[Torei:${context}] Suma de bytes inconsistente`);
    console.assert(state.files.length === dom.filesTableBody.querySelectorAll('tr[data-file-id]').length || state.destroyed, `[Torei:${context}] Conteo de archivos desfasado`);
    console.assert(state.peers.length === dom.railPeerList.children.length, `[Torei:${context}] Conteo de participantes desfasado`);
    if (state.destroyed) {
      console.assert(sumBytes === 0 && state.files.length === 0 && state.clips.length === 0 && state.strokes.length === 0, `[Torei:${context}] Estado destruido debe retener 0 bytes`);
    }
    if (context === 'init' && state.roomCode === 'M4RT') {
      console.assert(sumBytes === 1843200, `[Torei:init] Suma inicial esperada 1843200 B, obtuvo ${sumBytes}`);
    }
  }

  // Deterministic 21x21 QR-like matrix SVG (clean finder patterns, timing patterns, dark module)
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function buildQrSvg(seedText) {
    const N = 21;
    const grid = Array.from({ length: N }, () => Array(N).fill(null));
    const reserved = Array.from({ length: N }, () => Array(N).fill(false));

    const placeFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r += 1) {
        for (let c = -1; c <= 7; c += 1) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= N || cc < 0 || cc >= N) continue;
          const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
          let dark = false;
          if (inOuter) {
            const onEdge = r === 0 || r === 6 || c === 0 || c === 6;
            const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
            dark = onEdge || inCore;
          }
          grid[rr][cc] = dark;
          reserved[rr][cc] = true;
        }
      }
    };

    placeFinder(0, 0);
    placeFinder(0, N - 7);
    placeFinder(N - 7, 0);

    // Timing patterns
    for (let i = 8; i < N - 8; i += 1) {
      const dark = i % 2 === 0;
      grid[6][i] = dark;
      reserved[6][i] = true;
      grid[i][6] = dark;
      reserved[i][6] = true;
    }

    // Dark module (Version 1 standard position)
    grid[13][8] = true;
    reserved[13][8] = true;

    // Reserve format info strips
    for (let i = 0; i <= 8; i += 1) {
      if (!reserved[8][i]) { reserved[8][i] = true; grid[8][i] = (i % 3 === 0); }
      if (!reserved[i][8]) { reserved[i][8] = true; grid[i][8] = (i % 2 === 1); }
    }
    for (let i = N - 8; i < N; i += 1) {
      if (!reserved[8][i]) { reserved[8][i] = true; grid[8][i] = (i % 2 === 0); }
      if (!reserved[i][8]) { reserved[i][8] = true; grid[i][8] = (i % 3 === 1); }
    }

    // Deterministic fill seeded by room code
    let seed = hashSeed(`torei:${seedText}`);
    const nextBit = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return ((seed >>> 16) & 1) === 1;
    };

    for (let r = 0; r < N; r += 1) {
      for (let c = 0; c < N; c += 1) {
        if (!reserved[r][c]) {
          grid[r][c] = nextBit();
        }
      }
    }

    const q = 2; // quiet zone modules
    const size = N + q * 2;
    const rects = [];
    for (let r = 0; r < N; r += 1) {
      for (let c = 0; c < N; c += 1) {
        if (grid[r][c]) {
          rects.push(`<rect x="${c + q}" y="${r + q}" width="1" height="1"/>`);
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img" aria-label="Código QR de la sala ${seedText}"><rect width="${size}" height="${size}" fill="#FFFFFF"/><g fill="#111318">${rects.join('')}</g></svg>`;
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      dom.toast.hidden = true;
    }, 2600);
  }

  // Clipboard helper with fallback
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('fallback');
      }
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
    }
    if (successMsg) showToast(successMsg);
  }

  function getRoomUrl() {
    if (window.location.protocol === 'file:') {
      return `https://torei.app/sala/${state.roomCode}`;
    }
    const url = new URL(window.location.href);
    url.searchParams.set('room', state.roomCode);
    url.searchParams.delete('peer');
    return url.toString();
  }

  // BroadcastChannel real-time sync between tabs
  let channel = null;
  function initChannel() {
    if (channel) {
      try { channel.close(); } catch {}
      channel = null;
    }
    if (typeof BroadcastChannel !== 'function') return;
    channel = new BroadcastChannel(`torei-room-${state.roomCode}`);
    channel.onmessage = (event) => handleChannelMessage(event.data);
    emit('PEER_HELLO', {
      peer: {
        id: `peer-${tabId}`,
        name: localPeerName,
        initial: localShortName[0].toUpperCase(),
        paletteIdx: isHostTab ? 0 : 1,
        online: true
      }
    });
  }

  function emit(type, payload = {}) {
    if (!channel) return;
    try {
      channel.postMessage({ type, tabId, sender: localShortName, roomCode: state.roomCode, ...payload });
    } catch {}
  }

  function handleChannelMessage(msg) {
    if (!msg || msg.tabId === tabId || msg.roomCode !== state.roomCode) return;

    switch (msg.type) {
      case 'PEER_HELLO': {
        if (state.destroyed) return;
        const incoming = msg.peer;
        if (incoming && !state.peers.some((p) => p.name === incoming.name)) {
          state.peers.push({
            id: incoming.id,
            name: incoming.name,
            initial: incoming.initial,
            paletteIdx: state.peers.length % PEER_PALETTES.length,
            online: true,
            isSelf: false
          });
          renderPeers();
          updateSummary();
          showToast(`${incoming.name} entró a la mesa`);
        }
        if (isHostTab) {
          emit('STATE_SYNC', {
            ttlMode: state.ttlMode,
            ttlTotal: state.ttlTotal,
            ttlRemaining: state.ttlRemaining,
            clips: state.clips,
            files: state.files,
            strokes: state.strokes,
            captureLabel: state.captureLabel,
            customBgDataUrl: state.customBgDataUrl
          });
        }
        break;
      }
      case 'STATE_SYNC': {
        if (state.destroyed || isHostTab) return;
        state.ttlMode = msg.ttlMode;
        state.ttlTotal = msg.ttlTotal;
        state.ttlRemaining = msg.ttlRemaining;
        state.clips = Array.isArray(msg.clips) ? msg.clips : state.clips;
        state.files = Array.isArray(msg.files) ? msg.files : state.files;
        state.strokes = Array.isArray(msg.strokes) ? msg.strokes : state.strokes;
        state.captureLabel = msg.captureLabel || state.captureLabel;
        if (msg.customBgDataUrl && msg.customBgDataUrl !== state.customBgDataUrl) {
          loadCustomBackground(msg.customBgDataUrl, false);
        }
        renderAll();
        break;
      }
      case 'CLIP_ADD': {
        if (state.destroyed || !msg.clip) return;
        if (!state.clips.some((c) => c.id === msg.clip.id)) {
          state.clips.unshift(msg.clip);
          renderClips();
          updateSummary();
          showToast(`${msg.sender} compartió un clip`);
        }
        break;
      }
      case 'STROKE_ADD': {
        if (state.destroyed || !msg.stroke) return;
        if (!state.strokes.some((s) => s.id === msg.stroke.id)) {
          state.strokes.push(msg.stroke);
          drawBoard();
          renderBoardStatus();
        }
        break;
      }
      case 'BOARD_UNDO': {
        if (state.destroyed) return;
        state.strokes.pop();
        drawBoard();
        renderBoardStatus();
        break;
      }
      case 'BOARD_CLEAR': {
        if (state.destroyed) return;
        state.strokes = [];
        drawBoard();
        renderBoardStatus();
        showToast(`${msg.sender} limpió los trazos`);
        break;
      }
      case 'BOARD_BG': {
        if (state.destroyed || !msg.dataUrl) return;
        state.captureLabel = msg.label || 'Captura compartida';
        loadCustomBackground(msg.dataUrl, false);
        showToast(`${msg.sender} cambió la captura`);
        break;
      }
      case 'FILE_ADD': {
        if (state.destroyed || !msg.file) return;
        if (!state.files.some((f) => f.id === msg.file.id)) {
          state.files.push(msg.file);
          renderFiles();
          updateSummary();
          showToast(`${msg.sender} subió ${msg.file.name}`);
        }
        break;
      }
      case 'FILE_REMOVE': {
        if (state.destroyed) return;
        state.files = state.files.filter((f) => f.id !== msg.fileId);
        renderFiles();
        updateSummary();
        break;
      }
      case 'TTL_CHANGE': {
        if (state.destroyed) return;
        applyTtl(msg.ttlMode, msg.ttlTotal, msg.ttlRemaining, false);
        break;
      }
      case 'DESTROY': {
        if (state.destroyed) return;
        performDestroy(msg.reason || 'Borrado desde otra pestaña', false, msg.summary);
        break;
      }
      default:
        break;
    }
  }

  // Rendering: Header, QR, TTL, Peers
  function renderIdentityAndCodes() {
    document.title = `Torei · Mesa ${state.roomCode} · ${state.roomLabel}`;
    dom.crumbRoom.textContent = state.roomLabel;
    dom.crumbCode.textContent = state.roomCode;
    dom.mobileQrCode.textContent = state.roomCode;
    dom.railRoomCode.textContent = state.roomCode;
    dom.drawerRoomCode.textContent = state.roomCode;
    dom.modalRoomCode.textContent = state.roomCode;
    dom.sheetTitle.textContent = `Mesa ${state.roomCode} · ${state.roomLabel}`;
    dom.qrModalTitle.textContent = `Escaneá para entrar · ${state.roomLabel}`;
    dom.modalUrlPreview.textContent = `torei.app/sala/${state.roomCode}`;
    dom.peerIdentityLabel.textContent = isHostTab ? 'Sesión host · Vos' : `Conectado · ${localPeerName} (esta pestaña)`;

    const qrSvg = buildQrSvg(state.roomCode);
    dom.railQr.innerHTML = qrSvg;
    dom.drawerQr.innerHTML = qrSvg;
    dom.modalQr.innerHTML = qrSvg;
  }

  function renderTtl() {
    const isSession = state.ttlMode === 'session';
    let pct = 100;
    let timeText = 'Al salir';
    let captionText = 'Se borra';
    let tone = '';

    if (state.destroyed) {
      pct = 0;
      timeText = '00:00';
      captionText = 'Invalidado';
      tone = 'is-negative';
    } else if (!isSession) {
      pct = state.ttlTotal > 0 ? Math.max(0, Math.min(100, (state.ttlRemaining / state.ttlTotal) * 100)) : 0;
      timeText = formatClock(state.ttlRemaining);
      captionText = 'Se borra en';
      if (state.ttlRemaining < 60) {
        tone = 'is-negative';
      } else if (state.ttlRemaining < 300) {
        tone = 'is-warning';
      }
    }

    const applyFill = (el) => {
      el.style.width = `${pct.toFixed(1)}%`;
      el.classList.remove('is-warning', 'is-negative');
      if (tone) el.classList.add(tone);
    };
    const applyText = (el) => {
      el.textContent = timeText;
      el.classList.remove('is-warning', 'is-negative');
      if (tone) el.classList.add(tone);
    };

    applyFill(dom.railFuseFill);
    applyFill(dom.drawerFuseFill);
    applyText(dom.railTimer);
    applyText(dom.drawerTimer);
    dom.railFuseCaption.textContent = captionText;
    dom.drawerFuseCaption.textContent = captionText;
    dom.railFuseTrack.setAttribute('aria-valuenow', String(Math.round(pct)));

    // Sync segmented control active states
    [dom.railTtlGroup, dom.drawerTtlGroup].forEach((group) => {
      group.querySelectorAll('.seg-btn').forEach((btn) => {
        const active = btn.dataset.ttl === state.ttlMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        btn.disabled = state.destroyed;
      });
    });

    // Status dot in ticket
    dom.railStatusDot.classList.remove('is-warning', 'is-negative');
    dom.railStatus.classList.toggle('is-destroyed', state.destroyed);
    dom.railRoomCode.classList.toggle('is-invalid', state.destroyed);
    dom.btnExpandQr.disabled = state.destroyed;

    if (state.destroyed) {
      dom.railStatusDot.classList.add('is-negative');
      dom.railStatusText.textContent = 'Purgado';
    } else if (tone === 'is-negative') {
      dom.railStatusDot.classList.add('is-negative');
      dom.railStatusText.textContent = 'Por vencer';
    } else if (tone === 'is-warning') {
      dom.railStatusDot.classList.add('is-warning');
      dom.railStatusText.textContent = 'Menos de 5 m';
    } else {
      dom.railStatusText.textContent = 'En vivo';
    }
  }

  function updateSummary() {
    if (state.destroyed) return;
    const peerN = state.peers.length;
    const fileN = state.files.length;
    const sizeLabel = formatBytes(getTotalBytes());
    const fileWord = fileN === 1 ? 'archivo' : 'archivos';
    const ttlText = state.ttlMode === 'session'
      ? 'se borra al salir'
      : `se borra en ${formatClock(state.ttlRemaining)}`;
    dom.sheetSummary.textContent = `${peerN} en la mesa · ${fileN} ${fileWord} (${sizeLabel}) · ${ttlText}`;
  }

  function renderPeers() {
    const html = state.peers.map((p) => {
      const pal = PEER_PALETTES[p.paletteIdx % PEER_PALETTES.length];
      const selfTag = !isHostTab && p.name === localPeerName ? ' (vos)' : '';
      const offClass = state.destroyed ? ' is-offline' : '';
      const statusLabel = state.destroyed ? 'Desconectado' : 'Conectado';
      return `
        <li class="peer-item${offClass}">
          <div class="peer-main">
            <span class="peer-avatar" style="background-color:${pal.bg};color:${pal.ink};" aria-hidden="true">${escapeHtml(p.initial)}</span>
            <span class="peer-name">${escapeHtml(p.name + selfTag)}</span>
          </div>
          <span class="peer-conn${offClass}" title="${statusLabel}" aria-label="${statusLabel}"></span>
        </li>
      `;
    }).join('');
    dom.railPeerList.innerHTML = html;
    dom.drawerPeerList.innerHTML = html;
    const countText = state.destroyed ? '(0)' : `(${state.peers.length})`;
    dom.railPeerCount.textContent = countText;
    dom.drawerPeerCount.textContent = countText;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderClips() {
    const n = state.clips.length;
    dom.clipCountPill.textContent = `${n} ${n === 1 ? 'clip' : 'clips'}`;
    dom.mobCountClips.textContent = String(n);

    if (n === 0) {
      dom.clipList.innerHTML = '<li class="clip-item"><p class="clip-text" style="color:#4E5866;">Sin clips todavía. Pegá código, un enlace o una nota arriba.</p></li>';
      return;
    }

    dom.clipList.innerHTML = state.clips.map((clip) => {
      let bodyHtml = '';
      if (clip.kind === 'code') {
        bodyHtml = `<pre class="clip-pre"><code>${escapeHtml(clip.content)}</code></pre>`;
      } else if (clip.kind === 'url') {
        bodyHtml = `<a class="clip-url" href="${escapeHtml(clip.content)}" target="_blank" rel="noopener noreferrer">${escapeHtml(clip.content)}</a>`;
      } else {
        bodyHtml = `<p class="clip-text">${escapeHtml(clip.content)}</p>`;
      }

      const openBtn = clip.kind === 'url'
        ? `<a class="clip-btn" href="${escapeHtml(clip.content)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;">Abrir</a>`
        : '';

      return `
        <li class="clip-item" data-clip-id="${escapeHtml(clip.id)}">
          <div class="clip-meta">
            <div class="clip-author-wrap">
              <span class="clip-author">${escapeHtml(clip.author)}</span>
              <span class="clip-kind">${escapeHtml(clip.label)}</span>
            </div>
            <span class="clip-time">${escapeHtml(clip.time)}</span>
          </div>
          <div class="clip-copy-row">
            ${bodyHtml}
            <div class="clip-actions">
              ${openBtn}
              <button type="button" class="clip-btn" data-copy-clip="${escapeHtml(clip.id)}">Copiar</button>
            </div>
          </div>
        </li>
      `;
    }).join('');
  }

  function fileIconSvg() {
    return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 2H4.2C3.55 2 3 2.55 3 3.2V12.8C3 13.45 3.55 14 4.2 14H11.8C12.45 14 13 13.45 13 12.8V5.5L9.5 2Z"/><path d="M9.5 2V5.5H13"/></svg>`;
  }

  function renderFiles() {
    const n = state.files.length;
    const totalBytes = getTotalBytes();
    const totalStr = formatBytes(totalBytes);
    const word = n === 1 ? 'archivo' : 'archivos';

    dom.filesMetaPill.textContent = `${n} ${word} · ${totalStr}`;
    dom.filesTotalCell.textContent = totalStr;
    dom.filesTotalCell.title = `${totalBytes.toLocaleString('es-AR')} bytes exactos`;
    dom.filesCountCell.textContent = `${n} ${word}`;
    dom.mobCountFiles.textContent = String(n);

    if (dom.tfootLabel) {
      dom.tfootLabel.colSpan = window.innerWidth <= 640 ? 1 : 3;
    }

    if (n === 0) {
      dom.filesTableBody.innerHTML = '<tr class="files-empty-row"><td colspan="5">No hay archivos en esta mesa. Arrastrá alguno arriba para compartirlo.</td></tr>';
      return;
    }

    dom.filesTableBody.innerHTML = state.files.map((f) => `
      <tr data-file-id="${escapeHtml(f.id)}">
        <td>
          <span class="file-name-cell">${fileIconSvg()}<span>${escapeHtml(f.name)}</span></span>
        </td>
        <td>${escapeHtml(f.author)}</td>
        <td><span class="type-tag">${escapeHtml(f.type)}</span></td>
        <td class="num-col" title="${f.sizeBytes.toLocaleString('es-AR')} bytes">${escapeHtml(formatBytes(f.sizeBytes))}</td>
        <td class="act-col">
          <div class="row-actions">
            <button type="button" class="row-btn" data-download-file="${escapeHtml(f.id)}">Bajar</button>
            <button type="button" class="row-btn row-btn-remove" data-remove-file="${escapeHtml(f.id)}">Quitar</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  // Classify pasted text into code / url / text
  function classifyClip(text) {
    const trimmed = text.trim();
    if (/^https?:\/\/\S+$/i.test(trimmed)) {
      return { kind: 'url', label: 'Enlace' };
    }
    if (trimmed.includes('\n') && /[{}();=]|function |const |let |class |SELECT |def /i.test(trimmed)) {
      return { kind: 'code', label: 'Código' };
    }
    return { kind: 'text', label: 'Apunte' };
  }

  // Procedural starter classroom screenshot (light cool code editor + bucket diagram)
  const bgCanvas = document.createElement('canvas');
  bgCanvas.width = 960;
  bgCanvas.height = 540;
  let customBgImage = null;

  function buildStarterCapture() {
    const ctx = bgCanvas.getContext('2d');
    const W = bgCanvas.width;
    const H = bgCanvas.height;

    // Clean light editor background
    ctx.fillStyle = '#F7F9FC';
    ctx.fillRect(0, 0, W, H);

    // Subtle top window tab bar
    ctx.fillStyle = '#EBF0F6';
    ctx.fillRect(0, 0, W, 46);
    ctx.fillStyle = '#D8E0EA';
    ctx.fillRect(0, 46, W, 1);

    // Window dots
    ['#BCC6D4', '#BCC6D4', '#BCC6D4'].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(24 + i * 18, 23, 5, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });

    // Active tab
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(92, 10, 214, 36);
    ctx.fillStyle = '#1B56B8';
    ctx.fillRect(92, 10, 214, 2);
    ctx.fillStyle = '#111318';
    ctx.font = '600 16px "Schibsted Grotesk", sans-serif';
    ctx.fillText('hash_tabla.js', 112, 34);

    // Right context label
    ctx.fillStyle = '#4E5866';
    ctx.font = '500 15px "Schibsted Grotesk", sans-serif';
    ctx.fillText('Algoritmos II · Colisión en sonda lineal', 640, 30);

    // Editor panel (left 58%)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(20, 68, 540, 444);
    ctx.strokeStyle = '#D8E0EA';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(20, 68, 540, 444);

    // Gutter
    ctx.fillStyle = '#F3F6FA';
    ctx.fillRect(21, 69, 44, 442);

    const lines = [
      { n: '1', t: '// TP3 · Revisar condición de corte', c: '#657080' },
      { n: '2', t: 'const M = 7;', c: '#111318' },
      { n: '3', t: 'function hash(clave) {', c: '#1B56B8' },
      { n: '4', t: '  return clave.length % M;', c: '#111318' },
      { n: '5', t: '}', c: '#1B56B8' },
      { n: '6', t: '', c: '#111318' },
      { n: '7', t: 'function buscarEnHash(tabla, clave) {', c: '#1B56B8' },
      { n: '8', t: '  while (tabla[idx] !== null) {', c: '#B3261E' },
      { n: '9', t: '    if (tabla[idx].k === clave) return idx;', c: '#111318' },
      { n: '10', t: '    idx = (idx + 1) % M;', c: '#176B45' },
      { n: '11', t: '  }', c: '#111318' },
      { n: '12', t: '  // BUG: si la tabla está llena,', c: '#8A5300' },
      { n: '13', t: '  // entra en bucle infinito', c: '#8A5300' },
      { n: '14', t: '  return -1;', c: '#111318' },
      { n: '15', t: '}', c: '#1B56B8' }
    ];

    // Faint warning band on line 8
    ctx.fillStyle = '#FDECEB';
    ctx.fillRect(66, 263, 492, 24);

    ctx.font = '500 15px "IBM Plex Mono", monospace';
    lines.forEach((line, idx) => {
      const y = 102 + idx * 25.5;
      ctx.fillStyle = '#7B8797';
      ctx.fillText(line.n.padStart(2, ' '), 32, y);
      ctx.fillStyle = line.c;
      ctx.fillText(line.t, 78, y);
    });

    // Right panel: Array bucket diagram
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(584, 68, 356, 444);
    ctx.strokeStyle = '#D8E0EA';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(584, 68, 356, 444);

    ctx.fillStyle = '#111318';
    ctx.font = '600 18px "Schibsted Grotesk", sans-serif';
    ctx.fillText('Tabla hash (M = 7)', 612, 108);

    ctx.fillStyle = '#4E5866';
    ctx.font = '400 14px "Schibsted Grotesk", sans-serif';
    ctx.fillText('hash("ana") = 3   ·   hash("mar") = 3', 612, 134);

    const buckets = [
      { idx: 0, val: 'null', state: 'empty' },
      { idx: 1, val: '"sol"', state: 'ok' },
      { idx: 2, val: 'null', state: 'empty' },
      { idx: 3, val: '"ana"  <- colisión "mar"', state: 'bug' },
      { idx: 4, val: '"mar" (desplazado)', state: 'warn' },
      { idx: 5, val: 'null', state: 'empty' },
      { idx: 6, val: '"luz"', state: 'ok' }
    ];

    buckets.forEach((b, i) => {
      const y = 160 + i * 47;
      ctx.fillStyle = b.state === 'bug' ? '#FDECEB' : b.state === 'warn' ? '#FEF3C7' : '#F3F6FA';
      ctx.fillRect(612, y, 300, 38);
      ctx.strokeStyle = b.state === 'bug' ? '#B3261E' : b.state === 'warn' ? '#8A5300' : '#D8E0EA';
      ctx.lineWidth = b.state === 'bug' ? 1.8 : 1;
      ctx.strokeRect(612, y, 300, 38);

      // Index chip
      ctx.fillStyle = '#EBF0F6';
      ctx.fillRect(613, y + 1, 38, 36);
      ctx.fillStyle = '#111318';
      ctx.font = '600 14px "IBM Plex Mono", monospace';
      ctx.fillText(String(b.idx), 627, y + 24);

      ctx.fillStyle = b.state === 'bug' ? '#6E1410' : b.state === 'warn' ? '#6B3E00' : b.state === 'empty' ? '#6E7887' : '#111318';
      ctx.font = b.state === 'empty' ? '400 14px "IBM Plex Mono", monospace' : '500 14px "Schibsted Grotesk", sans-serif';
      ctx.fillText(b.val, 666, y + 24);
    });
  }

  // Board rendering & normalized vector strokes (projected to exact drawn image rect)
  let activeDraft = null;
  let canvasMetrics = { w: 960, h: 540, dpr: 1 };
  let lastDrawRect = { dx: 0, dy: 0, dw: 960, dh: 540 };

  function resizeCanvas() {
    const rect = dom.canvasStage.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(220, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dom.canvas.width = Math.round(w * dpr);
    dom.canvas.height = Math.round(h * dpr);
    canvasMetrics = { w, h, dpr };
    drawBoard();
  }

  function drawStroke(ctx, stroke, box) {
    const { dx, dy, dw, dh } = box;
    ctx.save();
    ctx.strokeStyle = stroke.color || ACCENT_HEX;
    ctx.fillStyle = stroke.color || ACCENT_HEX;
    ctx.lineWidth = stroke.width || 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (stroke.tool === 'pen' && Array.isArray(stroke.points) && stroke.points.length > 0) {
      ctx.beginPath();
      ctx.moveTo(dx + stroke.points[0].x * dw, dy + stroke.points[0].y * dh);
      if (stroke.points.length === 1) {
        ctx.lineTo(dx + stroke.points[0].x * dw + 0.5, dy + stroke.points[0].y * dh + 0.5);
      } else {
        for (let i = 1; i < stroke.points.length; i += 1) {
          ctx.lineTo(dx + stroke.points[i].x * dw, dy + stroke.points[i].y * dh);
        }
      }
      ctx.stroke();
    } else if (stroke.tool === 'circle') {
      const cx = dx + ((stroke.x0 + stroke.x1) / 2) * dw;
      const cy = dy + ((stroke.y0 + stroke.y1) / 2) * dh;
      const rx = Math.max(4, Math.abs(stroke.x1 - stroke.x0) * dw / 2);
      const ry = Math.max(4, Math.abs(stroke.y1 - stroke.y0) * dh / 2);
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (stroke.tool === 'arrow') {
      const x0 = dx + stroke.x0 * dw;
      const y0 = dy + stroke.y0 * dh;
      const x1 = dx + stroke.x1 * dw;
      const y1 = dy + stroke.y1 * dh;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      const angle = Math.atan2(y1 - y0, x1 - x0);
      const headLen = Math.max(9, (stroke.width || 3) * 3.4);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - headLen * Math.cos(angle - Math.PI / 6.5), y1 - headLen * Math.sin(angle - Math.PI / 6.5));
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - headLen * Math.cos(angle + Math.PI / 6.5), y1 - headLen * Math.sin(angle + Math.PI / 6.5));
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBoard() {
    const ctx = dom.canvas.getContext('2d');
    const { w, h, dpr } = canvasMetrics;
    ctx.setTransform(dpr || 1, 0, 0, dpr || 1, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Background image fill keeping crisp aspect contain on #F7F9FC
    ctx.fillStyle = '#F7F9FC';
    ctx.fillRect(0, 0, w, h);

    const source = customBgImage || bgCanvas;
    const sw = source.naturalWidth || source.width;
    const sh = source.naturalHeight || source.height;
    let drawRect = { dx: 0, dy: 0, dw: w, dh: h };
    if (sw > 0 && sh > 0) {
      const scale = Math.min(w / sw, h / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (w - dw) / 2;
      const dy = (h - dh) / 2;
      drawRect = { dx, dy, dw, dh };
      ctx.drawImage(source, dx, dy, dw, dh);
    }
    lastDrawRect = drawRect;

    state.strokes.forEach((s) => drawStroke(ctx, s, drawRect));
    if (activeDraft) {
      drawStroke(ctx, activeDraft, drawRect);
    }
  }

  function renderBoardStatus() {
    const n = state.strokes.length;
    const trazoWord = n === 1 ? 'trazo' : 'trazos';
    dom.boardStatus.textContent = `${state.captureLabel} · ${n} ${trazoWord}`;
    dom.btnUndo.disabled = n === 0;
    dom.btnClearBoard.disabled = n === 0;
  }

  function loadCustomBackground(dataUrl, shouldEmit = true) {
    const img = new Image();
    img.onload = () => {
      customBgImage = img;
      state.customBgDataUrl = dataUrl;
      drawBoard();
      renderBoardStatus();
      if (shouldEmit) {
        emit('BOARD_BG', { dataUrl, label: state.captureLabel });
      }
    };
    img.src = dataUrl;
  }

  function readImageFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.captureLabel = file.name ? file.name.slice(0, 26) : 'Captura pegada';
      loadCustomBackground(String(reader.result), true);
      showToast('Captura cargada en la pizarra');
    };
    reader.readAsDataURL(file);
  }

  function getCanvasPoint(e) {
    const rect = dom.canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const { dx, dy, dw, dh } = lastDrawRect;
    return {
      x: Math.max(0, Math.min(1, (px - dx) / (dw || rect.width))),
      y: Math.max(0, Math.min(1, (py - dy) / (dh || rect.height)))
    };
  }

  // Board pointer interactions
  dom.canvas.addEventListener('pointerdown', (e) => {
    if (state.destroyed || e.button !== 0) return;
    e.preventDefault();
    dom.canvas.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(e);
    if (state.activeTool === 'pen') {
      activeDraft = {
        id: `st-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        tool: 'pen',
        width: state.strokeWidth,
        color: ACCENT_HEX,
        points: [pt]
      };
    } else {
      activeDraft = {
        id: `st-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        tool: state.activeTool,
        width: state.strokeWidth,
        color: ACCENT_HEX,
        x0: pt.x,
        y0: pt.y,
        x1: pt.x,
        y1: pt.y
      };
    }
    drawBoard();
  });

  dom.canvas.addEventListener('pointermove', (e) => {
    if (!activeDraft) return;
    const pt = getCanvasPoint(e);
    if (activeDraft.tool === 'pen') {
      activeDraft.points.push(pt);
    } else {
      activeDraft.x1 = pt.x;
      activeDraft.y1 = pt.y;
    }
    drawBoard();
  });

  function commitDraft() {
    if (!activeDraft) return;
    const committed = activeDraft;
    activeDraft = null;
    state.strokes.push(committed);
    drawBoard();
    renderBoardStatus();
    emit('STROKE_ADD', { stroke: committed });
  }

  dom.canvas.addEventListener('pointerup', commitDraft);
  dom.canvas.addEventListener('pointercancel', commitDraft);

  // Tool & stroke width buttons
  document.querySelectorAll('[data-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTool = btn.dataset.tool;
      document.querySelectorAll('[data-tool]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  });

  document.querySelectorAll('[data-width]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.strokeWidth = Number(btn.dataset.width);
      document.querySelectorAll('[data-width]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  });

  function undoStroke() {
    if (state.strokes.length === 0) return;
    state.strokes.pop();
    drawBoard();
    renderBoardStatus();
    emit('BOARD_UNDO');
  }

  dom.btnUndo.addEventListener('click', undoStroke);
  dom.btnClearBoard.addEventListener('click', () => {
    if (state.strokes.length === 0) return;
    state.strokes = [];
    drawBoard();
    renderBoardStatus();
    emit('BOARD_CLEAR');
    showToast('Trazos limpiados');
  });

  dom.btnChangeCapture.addEventListener('click', () => dom.bgFileInput.click());
  dom.bgFileInput.addEventListener('change', () => {
    const file = dom.bgFileInput.files && dom.bgFileInput.files[0];
    if (file) readImageFile(file);
    dom.bgFileInput.value = '';
  });

  // Drag image onto canvas
  dom.canvasStage.addEventListener('dragover', (e) => {
    e.preventDefault();
    dom.canvasDropOverlay.hidden = false;
  });
  dom.canvasStage.addEventListener('dragleave', (e) => {
    if (!dom.canvasStage.contains(e.relatedTarget)) {
      dom.canvasDropOverlay.hidden = true;
    }
  });
  dom.canvasStage.addEventListener('drop', (e) => {
    e.preventDefault();
    dom.canvasDropOverlay.hidden = true;
    const files = [...(e.dataTransfer ? e.dataTransfer.files : [])];
    const imgFile = files.find((f) => f.type.startsWith('image/'));
    if (imgFile) readImageFile(imgFile);
  });

  // Ctrl+V paste image anywhere on the page
  document.addEventListener('paste', (e) => {
    if (state.destroyed) return;
    const items = e.clipboardData ? [...e.clipboardData.items] : [];
    const imgItem = items.find((it) => it.type.startsWith('image/'));
    if (imgItem) {
      e.preventDefault();
      readImageFile(imgItem.getAsFile());
    }
  });

  // Copy board image (ClipboardItem with PNG download fallback)
  dom.btnCopyImage.addEventListener('click', () => {
    dom.canvas.toBlob(async (blob) => {
      if (!blob) return;
      try {
        if (navigator.clipboard && typeof window.ClipboardItem === 'function' && window.isSecureContext) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          showToast('Imagen copiada al portapapeles');
          return;
        }
        throw new Error('clipboard-unavailable');
      } catch {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `torei-${state.roomCode.toLowerCase()}-pizarra.png`;
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('PNG descargado (portapapeles bloqueado en este origen)');
      }
    }, 'image/png');
  });

  // Clipboard composer
  dom.clipForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.destroyed) return;
    const text = dom.clipInput.value.trim();
    if (!text) return;
    const cls = classifyClip(text);
    const clip = {
      id: `clip-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      author: localShortName,
      kind: cls.kind,
      label: cls.label,
      time: 'ahora',
      content: text
    };
    state.clips.unshift(clip);
    dom.clipInput.value = '';
    renderClips();
    updateSummary();
    emit('CLIP_ADD', { clip });
    showToast('Clip enviado a la mesa');
  });

  dom.clipInput.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      dom.clipForm.requestSubmit();
    }
  });

  dom.clipList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy-clip]');
    if (!btn) return;
    const clip = state.clips.find((c) => c.id === btn.dataset.copyClip);
    if (!clip) return;
    copyText(clip.content, 'Clip copiado');
    btn.textContent = 'Copiado';
    btn.classList.add('is-copied');
    window.setTimeout(() => {
      btn.textContent = 'Copiar';
      btn.classList.remove('is-copied');
    }, 1500);
  });

  // File upload, drag-and-drop, download & remove
  function inferFileType(name) {
    const parts = name.split('.');
    if (parts.length < 2) return 'FILE';
    return parts[parts.length - 1].toUpperCase().slice(0, 5);
  }

  function addFiles(fileList) {
    if (state.destroyed) return;
    const arr = [...fileList];
    if (arr.length === 0) return;
    arr.forEach((f) => {
      const id = `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const meta = {
        id,
        name: f.name,
        author: localShortName,
        type: inferFileType(f.name),
        sizeBytes: f.size,
        mime: f.type || 'application/octet-stream',
        virtual: false
      };
      fileBlobs.set(id, f);
      state.files.push(meta);
      emit('FILE_ADD', { file: meta });
    });
    renderFiles();
    updateSummary();
    runAssertions('file-add');
    showToast(arr.length === 1 ? `Archivo agregado: ${arr[0].name}` : `${arr.length} archivos agregados`);
  }

  dom.btnPickFiles.addEventListener('click', () => dom.fileInput.click());
  dom.fileInput.addEventListener('change', () => {
    addFiles(dom.fileInput.files);
    dom.fileInput.value = '';
  });

  ['dragenter', 'dragover'].forEach((evt) => {
    dom.fileDropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dom.fileDropzone.classList.add('is-dragover');
    });
  });
  ['dragleave', 'drop'].forEach((evt) => {
    dom.fileDropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dom.fileDropzone.classList.remove('is-dragover');
    });
  });
  dom.fileDropzone.addEventListener('drop', (e) => {
    if (e.dataTransfer && e.dataTransfer.files) {
      addFiles(e.dataTransfer.files);
    }
  });

  function downloadFile(fileMeta) {
    if (fileBlobs.has(fileMeta.id)) {
      const blob = fileBlobs.get(fileMeta.id);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileMeta.name;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`Descargando ${fileMeta.name}`);
      return;
    }

    if (fileMeta.name.endsWith('.json')) {
      const sampleJson = JSON.stringify({
        curso: 'Algoritmos II',
        tp: 'TP3 Tablas Hash',
        tablaSize: 7,
        casosColision: [
          { clave: 'ana', hashEsperado: 3 },
          { clave: 'mar', hashEsperado: 3, posicionSondaLineal: 4 },
          { clave: 'sol', hashEsperado: 1 }
        ]
      }, null, 2);
      triggerBlobDownload(new Blob([sampleJson], { type: 'application/json' }), fileMeta.name);
      showToast(`Descargando ${fileMeta.name}`);
      return;
    }

    if (fileMeta.name.endsWith('.png')) {
      bgCanvas.toBlob((blob) => {
        if (blob) triggerBlobDownload(blob, fileMeta.name);
        showToast(`Descargando ${fileMeta.name}`);
      }, 'image/png');
      return;
    }

    const pdfStub = `Torei · Mesa ${state.roomCode}\nArchivo: ${fileMeta.name}\nResumen: Enunciado TP3 Algoritmos II (Tablas Hash y sonda lineal).`;
    triggerBlobDownload(new Blob([pdfStub], { type: 'text/plain;charset=utf-8' }), `${fileMeta.name}.txt`);
    showToast(`Vista de descarga generada para ${fileMeta.name}`);
  }

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  dom.filesTableBody.addEventListener('click', (e) => {
    const dlBtn = e.target.closest('[data-download-file]');
    if (dlBtn) {
      const meta = state.files.find((f) => f.id === dlBtn.dataset.downloadFile);
      if (meta) downloadFile(meta);
      return;
    }
    const rmBtn = e.target.closest('[data-remove-file]');
    if (rmBtn) {
      const fileId = rmBtn.dataset.removeFile;
      state.files = state.files.filter((f) => f.id !== fileId);
      fileBlobs.delete(fileId);
      renderFiles();
      updateSummary();
      runAssertions('file-remove');
      emit('FILE_REMOVE', { fileId });
      showToast('Archivo quitado de la mesa');
    }
  });

  // TTL controls & countdown tick
  function applyTtl(mode, total, remaining, shouldEmit = true) {
    if (state.destroyed) return;
    state.ttlMode = mode;
    if (mode === 'session') {
      state.ttlTotal = 0;
      state.ttlRemaining = 0;
    } else {
      state.ttlTotal = Number(total);
      state.ttlRemaining = Number(remaining);
    }
    renderTtl();
    updateSummary();
    if (shouldEmit) {
      emit('TTL_CHANGE', {
        ttlMode: state.ttlMode,
        ttlTotal: state.ttlTotal,
        ttlRemaining: state.ttlRemaining
      });
    }
  }

  function bindTtlGroup(group) {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ttl]');
      if (!btn || state.destroyed) return;
      const mode = btn.dataset.ttl;
      if (mode === 'session') {
        applyTtl('session', 0, 0, true);
        showToast('La mesa se borrará al cerrar la pestaña');
      } else {
        const secs = Number(mode);
        applyTtl(mode, secs, secs, true);
        showToast(secs === 900 ? 'Vencimiento ajustado a 15 min' : 'Vencimiento ajustado a 1 h');
      }
    });
  }
  bindTtlGroup(dom.railTtlGroup);
  bindTtlGroup(dom.drawerTtlGroup);

  const tickInterval = window.setInterval(() => {
    if (inLobby || state.destroyed || state.ttlMode === 'session') return;
    state.ttlRemaining = Math.max(0, state.ttlRemaining - 1);
    renderTtl();
    updateSummary();
    if (state.ttlRemaining === 0) {
      performDestroy('Vencimiento automático del TTL', true);
    }
  }, 1000);

  // Inline Destroy confirmation (zero native confirm())
  function setDestroyConfirmOpen(which, open) {
    if (which === 'rail') {
      dom.btnDestroyInit.hidden = open || state.destroyed;
      dom.railDestroyConfirm.hidden = !open;
    } else {
      dom.btnDrawerDestroyInit.hidden = open || state.destroyed;
      dom.drawerDestroyConfirm.hidden = !open;
    }
  }

  dom.btnDestroyInit.addEventListener('click', () => setDestroyConfirmOpen('rail', true));
  dom.btnDestroyNo.addEventListener('click', () => setDestroyConfirmOpen('rail', false));
  dom.btnDestroyYes.addEventListener('click', () => performDestroy('Borrado manual por host', true));

  dom.btnDrawerDestroyInit.addEventListener('click', () => setDestroyConfirmOpen('drawer', true));
  dom.btnDrawerDestroyNo.addEventListener('click', () => setDestroyConfirmOpen('drawer', false));
  dom.btnDrawerDestroyYes.addEventListener('click', () => {
    closeDrawer();
    performDestroy('Borrado manual por host', true);
  });

  function performDestroy(reason, shouldEmit, externalSummary = null) {
    if (state.destroyed) return;
    const summary = externalSummary || {
      filesCount: state.files.length,
      filesBytes: getTotalBytes(),
      clipsCount: state.clips.length,
      strokesCount: state.strokes.length,
      stamp: formatNowClock()
    };

    if (shouldEmit) {
      emit('DESTROY', { reason, summary });
    }

    // Purge all local memory state
    state.destroyed = true;
    state.destroyReason = reason;
    state.destroyStamp = summary.stamp;
    state.purgedSummary = summary;
    state.clips = [];
    state.files = [];
    state.strokes = [];
    state.customBgDataUrl = null;
    customBgImage = null;
    fileBlobs.clear();

    setDestroyConfirmOpen('rail', false);
    setDestroyConfirmOpen('drawer', false);
    dom.btnDestroyInit.hidden = true;
    dom.btnDrawerDestroyInit.hidden = true;
    dom.btnCopyLink.disabled = true;
    dom.btnOpenTab.disabled = true;

    // Populate auditable receipt
    const fWord = summary.filesCount === 1 ? 'archivo' : 'archivos';
    const cWord = summary.clipsCount === 1 ? 'clip' : 'clips';
    const sWord = summary.strokesCount === 1 ? 'trazo' : 'trazos';
    dom.receiptTime.textContent = summary.stamp;
    dom.receiptTitle.textContent = `Mesa ${state.roomCode} · ${state.roomLabel} destruida`;
    dom.receiptFiles.textContent = `${summary.filesCount} ${fWord} · ${formatBytes(summary.filesBytes)} purgados`;
    dom.receiptBoard.textContent = `${summary.clipsCount} ${cWord} y ${summary.strokesCount} ${sWord} borrados`;
    dom.receiptCodeState.textContent = `Código ${state.roomCode} invalidado`;
    dom.receiptReason.textContent = reason;

    dom.sheetActive.hidden = true;
    dom.sheetActive.classList.add('is-destroyed-hidden');
    dom.mobileTabs.hidden = true;
    dom.sheetDestroyed.hidden = false;

    renderTtl();
    renderPeers();
    renderClips();
    renderFiles();
    drawBoard();
    runAssertions('destroyed');
    window.clearTimeout(toastTimer);
    dom.toast.hidden = true;
    if (!shouldEmit) {
      showToast('Mesa destruida desde otra pestaña');
    }
  }

  function generateRoomCode() {
    let code = '';
    for (let i = 0; i < 4; i += 1) {
      code += CHAR_POOL[Math.floor(Math.random() * CHAR_POOL.length)];
    }
    if (code === state.roomCode) return generateRoomCode();
    return code;
  }

  dom.btnNewRoom.addEventListener('click', () => {
    const newCode = generateRoomCode();
    state.roomCode = newCode;
    state.destroyed = false;
    state.destroyReason = '';
    state.destroyStamp = '';
    state.purgedSummary = null;
    state.ttlMode = '3600';
    state.ttlTotal = DEFAULT_TTL_SECONDS;
    state.ttlRemaining = DEFAULT_TTL_SECONDS;
    state.captureLabel = 'Pizarra limpia';
    state.customBgDataUrl = null;
    customBgImage = null;
    state.clips = [];
    state.files = [];
    state.strokes = [];
    state.peers = [
      { id: `peer-${tabId}`, name: 'Vos (host)', initial: 'V', paletteIdx: 0, online: true, isSelf: true }
    ];

    if (window.history && window.location.protocol !== 'file:') {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('room', newCode);
      nextUrl.searchParams.delete('peer');
      window.history.replaceState({}, '', nextUrl.toString());
    }

    dom.btnDestroyInit.hidden = false;
    dom.btnDrawerDestroyInit.hidden = false;
    dom.btnCopyLink.disabled = false;
    dom.btnOpenTab.disabled = false;
    dom.sheetDestroyed.hidden = true;
    dom.sheetActive.hidden = false;
    dom.sheetActive.classList.remove('is-destroyed-hidden');
    dom.mobileTabs.hidden = false;

    initChannel();
    renderAll();
    resizeCanvas();
    showToast(`Mesa ${newCode} abierta y lista`);
  });

  // Topbar actions
  function handleCopyLink() {
    copyText(getRoomUrl(), `Link de mesa ${state.roomCode} copiado`);
  }
  dom.btnCopyLink.addEventListener('click', handleCopyLink);
  dom.btnModalCopyLink.addEventListener('click', handleCopyLink);

  function openSecondTab() {
    const targetUrl = `${window.location.pathname}?room=${encodeURIComponent(state.roomCode)}&peer=Sofi`;
    window.open(targetUrl, '_blank', 'noopener');
  }
  dom.btnOpenTab.addEventListener('click', openSecondTab);
  dom.btnDrawerOpenTab.addEventListener('click', openSecondTab);

  // Mobile content tabs
  dom.mobileTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tab]');
    if (!btn) return;
    const target = btn.dataset.tab;
    state.activeMobileTab = target;

    dom.mobileTabs.querySelectorAll('.mob-tab').forEach((t) => {
      const active = t === btn;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-panel]').forEach((panel) => {
      panel.classList.toggle('is-tab-active', panel.dataset.panel === target);
    });

    if (target === 'board') {
      window.requestAnimationFrame(resizeCanvas);
    }
  });

  // Mobile drawer open/close
  function openDrawer() {
    dom.mobileDrawer.hidden = false;
    dom.btnMobileQr.setAttribute('aria-expanded', 'true');
    dom.btnCloseDrawer.focus();
  }
  function closeDrawer() {
    dom.mobileDrawer.hidden = true;
    dom.btnMobileQr.setAttribute('aria-expanded', 'false');
    setDestroyConfirmOpen('drawer', false);
  }
  dom.btnMobileQr.addEventListener('click', openDrawer);
  dom.btnCloseDrawer.addEventListener('click', closeDrawer);
  dom.mobileDrawer.addEventListener('click', (e) => {
    if (e.target === dom.mobileDrawer) closeDrawer();
  });

  // Enlarged QR projector modal
  dom.btnExpandQr.addEventListener('click', () => {
    if (state.destroyed) return;
    dom.qrModal.hidden = false;
    dom.btnCloseQrModal.focus();
  });
  function closeQrModal() {
    dom.qrModal.hidden = true;
  }
  dom.btnCloseQrModal.addEventListener('click', closeQrModal);
  dom.qrModal.addEventListener('click', (e) => {
    if (e.target === dom.qrModal) closeQrModal();
  });

  // Global keyboard shortcuts (Escape + Ctrl+Z)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!dom.qrModal.hidden) closeQrModal();
      if (!dom.mobileDrawer.hidden) closeDrawer();
      setDestroyConfirmOpen('rail', false);
      setDestroyConfirmOpen('drawer', false);
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !state.destroyed) {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag !== 'TEXTAREA' && tag !== 'INPUT') {
        e.preventDefault();
        undoStroke();
      }
    }
  });

  // Responsive resize handling
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeCanvas();
      if (dom.tfootLabel) {
        dom.tfootLabel.colSpan = window.innerWidth <= 640 ? 1 : 3;
      }
    }, 60);
  });

  window.addEventListener('beforeunload', () => {
    window.clearInterval(tickInterval);
    if (channel) {
      try { channel.close(); } catch {}
    }
  });

  function renderAll() {
    renderIdentityAndCodes();
    renderTtl();
    renderPeers();
    renderClips();
    renderFiles();
    renderBoardStatus();
    updateSummary();
  }

  // =========================================================
  // Entry Lobby Controller (Crear Torei / Unirse a Torei)
  // =========================================================
  let qrScanTimers = [];

  function clearQrScanTimers() {
    qrScanTimers.forEach((t) => window.clearTimeout(t));
    qrScanTimers = [];
  }

  function resetQrScannerUi() {
    clearQrScanTimers();
    if (!dom.qrScannerViewport) return;
    dom.qrScannerViewport.classList.remove('is-scanning', 'is-detected');
    dom.scannerStatusText.textContent = 'Cámara lista · Apuntá al QR';
    dom.btnSimulateQrScan.disabled = false;
    dom.btnSimulateQrScanLabel.textContent = 'Simular escaneo de QR';
  }

  function showLobby(subView = 'home') {
    inLobby = true;
    resetQrScannerUi();
    if (dom.joinCodeError) dom.joinCodeError.hidden = true;
    dom.toreiLobby.hidden = false;
    dom.lobbyHomeView.hidden = subView !== 'home';
    dom.lobbyJoinView.hidden = subView !== 'join';
    dom.workspaceFrame.hidden = true;
    dom.topbarBreadcrumb.hidden = true;
    dom.topbarRoomActions.hidden = true;
    document.title = 'Torei · Crear o Unirse a una sala';
    if (subView === 'join' && dom.joinCodeInput) {
      window.requestAnimationFrame(() => dom.joinCodeInput.focus());
    }
  }

  function enterWorkspace(options = {}) {
    const mode = options.mode || 'create'; // 'create' | 'join' | 'direct'
    const code = (options.roomCode || 'M4RT').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'M4RT';
    const guestNameRaw = (options.peerName || '').trim();

    inLobby = false;
    resetQrScannerUi();

    if (mode === 'create') {
      isHostTab = true;
      localPeerName = 'Vos (host)';
      localShortName = 'Vos';
      state.roomCode = code;
      state.roomLabel = ROOM_LABEL;
      state.destroyed = false;
      state.destroyReason = '';
      state.destroyStamp = '';
      state.purgedSummary = null;
      state.ttlMode = '3600';
      state.ttlTotal = DEFAULT_TTL_SECONDS;
      state.ttlRemaining = INITIAL_REMAINING_SECONDS;
      state.clips = makeInitialClips();
      state.files = makeInitialFiles();
      state.strokes = makeInitialStrokes();
      state.peers = makeInitialPeers();
      state.captureLabel = 'Captura precargada';
      state.customBgDataUrl = null;
      customBgImage = null;
    } else if (mode === 'join') {
      const displayGuest = guestNameRaw ? guestNameRaw.slice(0, 20) : 'Invitado';
      isHostTab = false;
      localPeerName = displayGuest;
      localShortName = displayGuest;
      state.roomCode = code;
      state.roomLabel = code === 'M4RT' ? ROOM_LABEL : `Sala ${code}`;
      state.destroyed = false;
      state.destroyReason = '';
      state.destroyStamp = '';
      state.purgedSummary = null;
      state.ttlMode = '3600';
      state.ttlTotal = DEFAULT_TTL_SECONDS;
      state.ttlRemaining = INITIAL_REMAINING_SECONDS;
      state.clips = makeInitialClips();
      state.files = makeInitialFiles();
      state.strokes = makeInitialStrokes();
      state.peers = makeInitialPeers();
      state.captureLabel = 'Captura precargada';
      state.customBgDataUrl = null;
      customBgImage = null;
    }

    // Restore workspace controls in case previous session was destroyed
    dom.btnDestroyInit.hidden = false;
    dom.btnDrawerDestroyInit.hidden = false;
    dom.btnCopyLink.disabled = false;
    dom.btnOpenTab.disabled = false;
    dom.sheetDestroyed.hidden = true;
    dom.sheetActive.hidden = false;
    dom.sheetActive.classList.remove('is-destroyed-hidden');
    dom.mobileTabs.hidden = false;

    dom.toreiLobby.hidden = true;
    dom.workspaceFrame.hidden = false;
    dom.topbarBreadcrumb.hidden = false;
    dom.topbarRoomActions.hidden = false;

    buildStarterCapture();
    renderAll();
    initChannel();

    window.requestAnimationFrame(() => {
      resizeCanvas();
      drawBoard();
      if (dom.tfootLabel) {
        dom.tfootLabel.colSpan = window.innerWidth <= 640 ? 1 : 3;
      }
    });

    if (mode === 'create') {
      showToast(`Torei ${state.roomCode} creado · Escaneá el QR para conectar`);
    } else if (mode === 'join') {
      showToast(`Te uniste a la sala ${state.roomCode} como ${localShortName}`);
    }
  }

  // Lobby event listeners
  if (dom.btnLobbyCreate) {
    dom.btnLobbyCreate.addEventListener('click', () => {
      enterWorkspace({ mode: 'create', roomCode: 'M4RT' });
    });
  }

  if (dom.btnLobbyJoin) {
    dom.btnLobbyJoin.addEventListener('click', () => {
      showLobby('join');
    });
  }

  if (dom.btnLobbyBack) {
    dom.btnLobbyBack.addEventListener('click', () => {
      showLobby('home');
    });
  }

  if (dom.btnBackToLobby) {
    dom.btnBackToLobby.addEventListener('click', () => {
      showLobby('home');
    });
  }

  if (dom.brandHomeLink) {
    dom.brandHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      showLobby('home');
    });
  }

  if (dom.btnQuickFillM4RT && dom.joinCodeInput) {
    dom.btnQuickFillM4RT.addEventListener('click', () => {
      dom.joinCodeInput.value = 'M4RT';
      dom.joinCodeError.hidden = true;
      dom.joinCodeInput.focus();
    });
  }

  if (dom.joinCodeInput) {
    dom.joinCodeInput.addEventListener('input', () => {
      dom.joinCodeInput.value = dom.joinCodeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
      if (dom.joinCodeError) dom.joinCodeError.hidden = true;
    });
  }

  if (dom.joinCodeForm) {
    dom.joinCodeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = (dom.joinCodeInput.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (raw.length < 4) {
        dom.joinCodeError.textContent = 'Ingresá los 4 caracteres del código de sala (ej: M4RT).';
        dom.joinCodeError.hidden = false;
        dom.joinCodeInput.focus();
        return;
      }
      dom.joinCodeError.hidden = true;
      enterWorkspace({
        mode: 'join',
        roomCode: raw,
        peerName: dom.joinPeerNameInput ? dom.joinPeerNameInput.value : ''
      });
    });
  }

  if (dom.btnSimulateQrScan) {
    dom.btnSimulateQrScan.addEventListener('click', () => {
      clearQrScanTimers();
      dom.btnSimulateQrScan.disabled = true;
      dom.btnSimulateQrScanLabel.textContent = 'Enfocando QR...';
      dom.qrScannerViewport.classList.remove('is-detected');
      dom.qrScannerViewport.classList.add('is-scanning');
      dom.scannerStatusText.textContent = 'Escaneando código QR...';

      const t1 = window.setTimeout(() => {
        dom.qrScannerViewport.classList.remove('is-scanning');
        dom.qrScannerViewport.classList.add('is-detected');
        dom.scannerStatusText.textContent = '✓ QR detectado · Sala M4RT';
        dom.btnSimulateQrScanLabel.textContent = 'Conectando a M4RT...';
      }, 650);

      const t2 = window.setTimeout(() => {
        enterWorkspace({
          mode: 'join',
          roomCode: 'M4RT',
          peerName: (dom.joinPeerNameInput && dom.joinPeerNameInput.value.trim()) || 'Invitado (QR)'
        });
      }, 1150);

      qrScanTimers.push(t1, t2);
    });
  }

  // Boot: start in Lobby unless opened directly with ?room=...
  if (inLobby) {
    showLobby('home');
  } else {
    enterWorkspace({ mode: 'direct', roomCode: initialRoomParam });
    runAssertions('init');
  }

  // Re-draw procedural editor once web fonts settle so IBM Plex Mono & Schibsted Grotesk render crisply inside canvas
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!inLobby && !customBgImage && !state.destroyed) {
        buildStarterCapture();
        drawBoard();
      }
    });
  }
})();
