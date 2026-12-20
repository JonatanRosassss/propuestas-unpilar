(() => {
  'use strict';

  /* =================================================================
   * 1. Catálogo de Unidades, Conceptos y Sinónimos (Algoritmos II)
   * ================================================================= */
  const UNIT_DEFS = [
    { id: 'U1', code: 'U1', name: 'Tablas Hash', expected: 3 },
    { id: 'U2', code: 'U2', name: 'Árboles AVL / B-Trees', expected: 3 },
    { id: 'U3', code: 'U3', name: 'Grafos', expected: 3 },
    { id: 'U4', code: 'U4', name: 'Prog. Dinámica', expected: 1 }
  ];

  // 14 conceptos iniciales (U1:6, U2:4, U3:4) + 3 de U4 al inyectar Teórica 4 = 17
  // 9 archivos iniciales + 14 conceptos = 23 NODOS VIVOS desde el segundo 0
  const CONCEPT_DEFS = [
    {
      id: 'c-colisiones',
      label: 'Colisiones',
      unit: 'U1',
      desc: 'Choque de dos claves distintas en el mismo índice o cubeta de una tabla hash.',
      terms: ['colision', 'colisiones']
    },
    {
      id: 'c-factor-carga',
      label: 'Factor de carga',
      unit: 'U1',
      desc: 'Relación entre elementos cargados y capacidad del arreglo; controla cuándo hacer rehash.',
      terms: ['factor de carga', 'rehash', 'redimensionar']
    },
    {
      id: 'c-sondeo',
      label: 'Sondeo lineal',
      unit: 'U1',
      desc: 'Resolución de colisiones en direccionamiento abierto buscando celdas libres cercanas.',
      terms: ['sondeo lineal', 'sondeo cuadratico', 'direccionamiento abierto']
    },
    {
      id: 'c-listas',
      label: 'Listas enlazadas',
      unit: 'U1',
      desc: 'Encadenamiento separado: cada cubeta apunta a una lista dinámica de registros.',
      terms: ['lista enlazada', 'listas enlazadas', 'encadenamiento separado', 'encadenamiento']
    },
    {
      id: 'c-memoria',
      label: 'Memoria contigua',
      unit: 'U1',
      desc: 'Almacenamiento en vector lineal con buena localidad de caché pero límite de capacidad.',
      terms: ['memoria contigua', 'arreglo contiguo', 'vector']
    },
    {
      id: 'c-clave-dup',
      label: 'Clave duplicada',
      unit: 'U1',
      desc: 'Dos registros que comparten identificador lógico y exigen actualización o desempate.',
      terms: ['clave duplicada', 'claves duplicadas', 'identificador', 'identificadores', 'padron']
    },
    {
      id: 'c-balance',
      label: 'Factor de balance',
      unit: 'U2',
      desc: 'Diferencia de alturas entre subárbol izquierdo y derecho, acotada en [-1, 1] para AVL.',
      terms: ['factor de balance', 'desbalance', 'subarbol']
    },
    {
      id: 'c-rotaciones',
      label: 'Rotaciones AVL',
      unit: 'U2',
      desc: 'Reorganizaciones simples o dobles que restauran el equilibrio tras insertar o borrar.',
      terms: ['rotacion simple', 'rotacion doble', 'rotaciones', 'rotacion']
    },
    {
      id: 'c-disco',
      label: 'Bloques de disco',
      unit: 'U2',
      desc: 'Agrupación de muchas claves por nodo en B-Trees para reducir lecturas lentas de I/O.',
      terms: ['bloque de disco', 'bloques de disco', 'ramificacion', 'b-tree', 'b-trees']
    },
    {
      id: 'c-logn',
      label: 'Balanceo O(log n)',
      unit: 'U2',
      desc: 'Garantía de altura acotada que mantiene búsquedas e inserciones en tiempo logarítmico.',
      terms: ['logaritmica', 'o(log n)', 'altura acotada', 'altura del arbol', 'altura']
    },
    {
      id: 'c-bfs-dfs',
      label: 'BFS / DFS',
      unit: 'U3',
      desc: 'Recorridos base de grafos: por capas con cola FIFO (BFS) o en profundidad con pila (DFS).',
      terms: ['bfs', 'dfs', 'cola fifo', 'pila']
    },
    {
      id: 'c-caminos',
      label: 'Caminos mínimos',
      unit: 'U3',
      desc: 'Cálculo de la distancia más corta entre vértices según pesos positivos o negativos.',
      terms: ['ruta minima', 'distancia minima', 'dijkstra', 'camino minimo', 'caminos minimos']
    },
    {
      id: 'c-prioridad',
      label: 'Cola de prioridad',
      unit: 'U3',
      desc: 'Estructura heap que extrae en cada paso el vértice tentativo más cercano en Dijkstra.',
      terms: ['cola de prioridad', 'voraz', 'heap']
    },
    {
      id: 'c-negativos',
      label: 'Pesos negativos',
      unit: 'U3',
      desc: 'Aristas de costo negativo o descuentos que obligan a usar Bellman-Ford en vez de Dijkstra.',
      terms: ['pesos negativos', 'peso negativo', 'bellman-ford', 'bellman ford', 'costo negativo', 'relajacion']
    },
    // U4 — solo aparecen al inyectar Teórica 4.pdf o crear nota con esos términos
    {
      id: 'c-subproblemas',
      label: 'Subproblemas',
      unit: 'U4',
      desc: 'División de un problema grande en estados repetidos con subestructura óptima.',
      terms: ['subproblemas superpuestos', 'subestructura optima', 'subproblemas']
    },
    {
      id: 'c-memoizacion',
      label: 'Memoización',
      unit: 'U4',
      desc: 'Estrategia top-down que cachea resultados previos en una tabla hash por estado.',
      terms: ['memoizacion', 'memoización', 'top-down', 'cache']
    },
    {
      id: 'c-tabulacion',
      label: 'Tabulación',
      unit: 'U4',
      desc: 'Construcción iterativa bottom-up siguiendo el orden topológico sobre un DAG.',
      terms: ['tabulacion', 'tabulación', 'bottom-up', 'dag']
    }
  ];

  const CONTRAST_CONNECTORS = ['a diferencia de', 'sin embargo', 'en cambio'];

  const SYNONYM_MAP = {
    legajo: ['clave', 'claves', 'identificador', 'identificadores', 'padron', 'colision', 'colisiones', 'hash', 'duplicada'],
    legajos: ['clave', 'claves', 'identificador', 'identificadores', 'padron', 'colision', 'colisiones', 'hash', 'duplicada'],
    alumno: ['registro', 'registros', 'entrada', 'entradas', 'clave', 'identificador'],
    alumnos: ['registro', 'registros', 'entrada', 'entradas', 'clave', 'identificador'],
    mismo: ['duplicada', 'duplicado', 'duplicadas', 'colision', 'colisiones', 'repetida', 'igual'],
    misma: ['duplicada', 'duplicado', 'colision', 'colisiones', 'repetida'],
    colision: ['colisiones', 'duplicada', 'sondeo', 'encadenamiento', 'hash', 'cubeta'],
    hash: ['tabla', 'colision', 'sondeo', 'encadenamiento', 'factor', 'carga', 'rehash', 'memoria'],
    rotaciones: ['rotacion', 'balance', 'desbalance', 'avl', 'altura', 'subarbol', 'logaritmica'],
    rotacion: ['rotaciones', 'balance', 'desbalance', 'avl', 'altura', 'subarbol'],
    altura: ['balance', 'desbalance', 'rotacion', 'avl', 'logaritmica', 'ramificacion', 'b-tree', 'arbol'],
    balance: ['avl', 'rotacion', 'subarbol', 'altura', 'desbalance', 'logaritmica'],
    disco: ['bloque', 'bloques', 'b-tree', 'b-trees', 'ramificacion', 'almacenamiento'],
    camino: ['ruta', 'rutas', 'distancia', 'recorrido', 'aristas', 'grafo', 'dijkstra', 'bellman-ford', 'minima'],
    caminos: ['ruta', 'rutas', 'distancia', 'recorridos', 'aristas', 'grafo', 'dijkstra', 'bellman-ford', 'minima'],
    corto: ['minima', 'minimo', 'dijkstra', 'bellman-ford', 'relajacion', 'distancia'],
    corta: ['minima', 'minimo', 'dijkstra', 'bellman-ford', 'relajacion', 'distancia'],
    negativo: ['negativos', 'bellman-ford', 'bellman', 'relajacion', 'ciclo', 'costo'],
    negativos: ['negativo', 'bellman-ford', 'bellman', 'relajacion', 'ciclo', 'costo'],
    dijkstra: ['bellman-ford', 'prioridad', 'ruta', 'minima', 'grafo', 'relajacion'],
    dinamica: ['memoizacion', 'tabulacion', 'subproblemas', 'dag', 'subestructura', 'dp'],
    memoizacion: ['hash', 'tabla', 'cache', 'subproblemas', 'top-down']
  };

  const STOPWORDS = new Set([
    'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'de', 'del', 'al', 'a', 'en', 'y', 'o',
    'que', 'si', 'se', 'su', 'sus', 'por', 'para', 'con', 'sin', 'es', 'son', 'fue', 'ser', 'como',
    'mas', 'pero', 'ya', 'cuando', 'donde', 'quien', 'tienen', 'tiene', 'hay', 'sobre', 'entre',
    'hacia', 'este', 'esta', 'estos', 'estas', 'ese', 'esa', 'eso', 'muy', 'todo', 'todos', 'cada',
    'solo', 'sino', 'nos', 'les', 'lo', 'le', 'me', 'te', 'mi', 'tu', 'cual', 'cuales', 'porque',
    'dos', 'tres', 'uno', 'pasa', 'puede', 'pueden', 'hace', 'hacer', 'usar', 'usa', 'usan'
  ]);

  /* =================================================================
   * 2. Corpus real inicial (9 archivos en U1-U3; U4 arranca vacía)
   *    Ningún archivo contiene "legajo", "alumno" ni "mismo" para que
   *    Ctrl+F Exacto sea 100% honesto (0 coincidencias).
   * ================================================================= */
  const INITIAL_SOURCES = [
    {
      id: 'clase-04-hash',
      title: 'apunte-clase-04-hash.md',
      shortTitle: 'clase-04-hash.md',
      unit: 'U1',
      format: 'md',
      kind: 'Apunte de clase',
      date: '14 sep',
      text: 'Cuando dos registros producen una clave duplicada o caen en la cubeta compartida, ocurre una colisión en la tabla hash. A diferencia de las listas enlazadas por encadenamiento separado, el sondeo lineal recorre el siguiente índice libre en memoria contigua, cuidando que el factor de carga no supere 0.7.'
    },
    {
      id: 'cormen-cap11',
      title: 'cormen-cap11-extracto.pdf',
      shortTitle: 'cormen-cap11.pdf',
      unit: 'U1',
      format: 'pdf',
      kind: 'Extracto PDF',
      date: '16 sep',
      text: 'En el análisis de colisiones dentro de tablas hash, el encadenamiento con listas enlazadas tolera un factor de carga mayor a 1 con degradación gradual. Sin embargo, el sondeo lineal en direccionamiento abierto sufre agrupamiento primario cuando varias entradas comparten índice y alarga las inspecciones fallidas.'
    },
    {
      id: 'parcial-2025-ej2',
      title: 'parcial-2025-ej2.md',
      shortTitle: 'parcial-2025-ej2.md',
      unit: 'U1',
      format: 'md',
      kind: 'Práctica parcial',
      date: '20 sep',
      text: 'Ejercicio de tabla hash para padrón de identificadores: ante una clave duplicada se debe actualizar el registro asociado o resolver la colisión mediante sondeo cuadrático. Al superar el factor de carga umbral se ejecuta un rehash duplicando la capacidad del vector en memoria contigua.'
    },
    {
      id: 'avl-rotaciones',
      title: 'diapositivas-avl-rotaciones.pdf',
      shortTitle: 'avl-rotaciones.pdf',
      unit: 'U2',
      format: 'pdf',
      kind: 'Diapositivas PDF',
      date: '28 sep',
      text: 'En un árbol AVL cada nodo mantiene un factor de balance entre -1 y 1 calculado como diferencia entre la altura de su subárbol izquierdo y derecho. Cuando una inserción genera desbalance, una rotación simple corrige casos externos; en cambio, una rotación doble reequilibra zigzags internos y preserva la complejidad logarítmica O(log n).'
    },
    {
      id: 'b-trees-disco',
      title: 'resumen-b-trees-disco.md',
      shortTitle: 'b-trees-disco.md',
      unit: 'U2',
      format: 'md',
      kind: 'Resumen',
      date: '02 oct',
      text: 'A diferencia de los árboles binarios balanceados en memoria contigua, los B-Trees agrupan cientos de claves dentro de un bloque de disco para maximizar el factor de ramificación. Esta estructura reduce la altura del árbol y minimiza los accesos lentos manteniendo búsquedas de complejidad logarítmica.'
    },
    {
      id: 'lab-05-benchmark',
      title: 'lab-05-benchmark-busqueda.md',
      shortTitle: 'lab-05-benchmark.md',
      unit: 'U2',
      format: 'md',
      kind: 'Laboratorio',
      date: '06 oct',
      text: 'Medimos inserciones secuenciales sobre árbol AVL y tabla hash con factor de carga controlado. El árbol AVL conservó altura acotada aplicando rotación simple y recalibrando el factor de balance en cada paso. Sin embargo, para búsquedas puntuales sin rango ordenado, la tabla hash superó la complejidad logarítmica.'
    },
    {
      id: 'clase-09-bfs-dfs',
      title: 'apunte-clase-09-bfs-dfs.md',
      shortTitle: 'clase-09-bfs-dfs.md',
      unit: 'U3',
      format: 'md',
      kind: 'Apunte de clase',
      date: '14 oct',
      text: 'El recorrido BFS explora un grafo por capas utilizando una cola FIFO, garantizando hallar la distancia mínima en cantidad de aristas cuando todos los enlaces valen igual. Sin embargo, el recorrido DFS prioriza profundidad con una pila y resulta preferible para detectar ciclos y ordenamientos topológicos.'
    },
    {
      id: 'dijkstra-bellman',
      title: 'dijkstra-vs-bellman-ford.md',
      shortTitle: 'dijkstra-bellman.md',
      unit: 'U3',
      format: 'md',
      kind: 'Comparativa',
      date: '19 oct',
      text: 'Para calcular la ruta mínima en un grafo con aristas no negativas, Dijkstra extrae vértices mediante una cola de prioridad y aplica relajación voraz una sola vez por nodo. En cambio, Bellman-Ford itera la relajación sobre todas las aristas hasta V-1 veces para admitir pesos negativos y advertir ciclos de costo negativo.'
    },
    {
      id: 'tp-rutas-pilar',
      title: 'guia-tp-rutas-pilar.pdf',
      shortTitle: 'tp-rutas-pilar.pdf',
      unit: 'U3',
      format: 'pdf',
      kind: 'Guía TP PDF',
      date: '23 oct',
      text: 'El trabajo práctico modela tramos viales de Pilar como un grafo dirigido donde cada peaje altera el costo. A diferencia de los escenarios con peajes positivos donde basta Dijkstra y su cola de prioridad para la distancia mínima, si aparecen descuentos y pesos negativos se exige Bellman-Ford para ejecutar la relajación de cada ruta mínima.'
    }
  ];

  const SAMPLE_TEORICA_4 = {
    id: 'teorica-04-dp',
    title: 'teorica-04-prog-dinamica.pdf',
    shortTitle: 'teorica-04-dp.pdf',
    unit: 'U4',
    format: 'pdf',
    kind: 'Teórica PDF',
    date: 'Hoy',
    text: 'La programación dinámica resuelve problemas con subestructura óptima y subproblemas superpuestos evitando recomputaciones. A diferencia de la recursión ingenua, la memoización top-down guarda resultados previos en una tabla hash indexada por clave de estado. Sin embargo, la tabulación bottom-up recorre estados en orden topológico sobre un DAG, de forma análoga a la relajación de una ruta mínima en grafos.'
  };

  const LIVE_EXAMPLE_TEXT = 'En dijkstra si hay pesos negativos conviene bellman ford o grafos con tablas hash y memoización para cachear subproblemas.';

  const STORAGE_CUSTOM = 'trama_v2_custom_sources';
  const STORAGE_REVIEW = 'trama_v2_reviewed_ids';

  /* =================================================================
   * 3. Estado global
   * ================================================================= */
  const state = {
    sources: [],
    activeConcepts: [],
    edges: [],           // { key, a, b, type: 'file-concept'|'file-file'|'contrast', weight, score, sharedLabels, connector }
    units: [],
    selectedNodeId: 'c-colisiones',
    hoveredNodeId: null,
    filter: 'all',       // 'all' | 'concept' | 'file'
    searchMode: 'intent', // 'intent' | 'exact'
    query: '',
    searchResult: null,  // { mode, query, exactMatches, hitFileIds, hitConceptIds, routeNodeIds, translations, score }
    inspectorTab: 'reader', // 'reader' | 'writer'
    mobilePanel: 'brain',   // 'brain' | 'vault' | 'inspector'
    draftText: '',
    draftTitle: 'apunte-en-vivo.md',
    draftUnit: 'auto',
    draftMatches: { conceptIds: [], fileScores: [] },
    reviewedIds: loadSet(STORAGE_REVIEW),
    customIds: new Set(),
    newlyAddedIds: new Set(),
    confirmingReset: false
  };

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveSet(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify([...setObj]));
    } catch {
      // ignore quota errors
    }
  }

  function loadCustomSources() {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOM);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCustomSources() {
    try {
      const custom = state.sources.filter((s) => state.customIds.has(s.id));
      localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(custom));
    } catch {
      // ignore quota errors
    }
  }

  /* =================================================================
   * 4. Motor semántico local (TF-IDF + sinónimos + conectores)
   * ================================================================= */
  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function tokenize(str) {
    return normalize(str)
      .replace(/[^a-z0-9-\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
  }

  function detectConcepts(text) {
    const norm = normalize(text);
    return CONCEPT_DEFS
      .filter((c) => c.terms.some((t) => norm.includes(normalize(t))))
      .map((c) => c.id);
  }

  function detectConnectors(text) {
    const norm = normalize(text);
    return CONTRAST_CONNECTORS.filter((c) => norm.includes(normalize(c)));
  }

  function autoDetectUnit(text) {
    const norm = normalize(text);
    const hits = { U1: 0, U2: 0, U3: 0, U4: 0 };
    for (const c of CONCEPT_DEFS) {
      if (c.terms.some((t) => norm.includes(normalize(t)))) hits[c.unit] += 2;
    }
    if (/programacion dinamica|memoizacion|tabulacion|subproblema|\bdag\b|\bdp\b/.test(norm)) hits.U4 += 4;
    if (/hash|colision|sondeo|rehash|legajo|cubeta/.test(norm)) hits.U1 += 3;
    if (/avl|b-tree|rotacion|subarbol|disco/.test(norm)) hits.U2 += 3;
    if (/grafo|dijkstra|bellman|bfs|dfs|arista|ruta minima/.test(norm)) hits.U3 += 3;
    const best = Object.entries(hits).sort((a, b) => b[1] - a[1])[0];
    return best[1] > 0 ? best[0] : 'U4';
  }

  function shortLabelForTitle(title) {
    const clean = String(title || '').trim();
    if (clean.length <= 22) return clean;
    const extIdx = clean.lastIndexOf('.');
    const ext = extIdx > -1 ? clean.slice(extIdx) : '';
    const base = extIdx > -1 ? clean.slice(0, extIdx) : clean;
    return `${base.slice(0, 17)}…${ext}`;
  }

  function makeEdgeKey(a, b) {
    return [a, b].sort().join('__');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightExcerpt(text, termsToHighlight = [], violetTerms = []) {
    let safe = escapeHtml(text);

    // Highlight contrast connectors softly
    for (const conn of CONTRAST_CONNECTORS) {
      const re = new RegExp(`(${conn})`, 'gi');
      safe = safe.replace(re, '<span class="hl-contrast">$1</span>');
    }

    const applyTerms = (terms, cls) => {
      const unique = [...new Set(terms.map((t) => t.trim()).filter((t) => t.length >= 3))]
        .sort((a, b) => b.length - a.length);
      for (const term of unique) {
        const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        // Accent-friendly matching on common Spanish letters
        const pattern = escaped
          .replace(/a/gi, '[aá]')
          .replace(/e/gi, '[eé]')
          .replace(/i/gi, '[ií]')
          .replace(/o/gi, '[oó]')
          .replace(/u/gi, '[uú]');
        const re = new RegExp(`(?<![\\p{L}])(${pattern}\\w*)(?![\\p{L}])`, 'giu');
        safe = safe.replace(re, (m, _g1, offset) => {
          // Avoid nesting inside HTML tags or existing highlights
          const prefix = safe.slice(Math.max(0, offset - 28), offset);
          if (/<[^>]*$/.test(prefix) || prefix.includes('class="hl-')) return m;
          return `<mark class="${cls}">${m}</mark>`;
        });
      }
    };

    applyTerms(violetTerms, 'hl-violet');
    applyTerms(termsToHighlight, 'hl-cyan');
    return safe;
  }

  // Global TF-IDF cache for scoring drafts & queries
  let tfidfCache = { df: new Map(), vectors: new Map(), nDocs: 0 };

  function recomputeCorpus() {
    const sources = state.sources;
    const nDocs = sources.length;
    const df = new Map();
    const docTF = new Map();

    for (const src of sources) {
      const tokens = tokenize(src.text + ' ' + src.title.replace(/[-_.]/g, ' '));
      const tf = new Map();
      for (const tok of tokens) tf.set(tok, (tf.get(tok) || 0) + 1);
      for (const tok of tf.keys()) df.set(tok, (df.get(tok) || 0) + 1);
      docTF.set(src.id, { tf, total: tokens.length || 1 });
    }

    const vectors = new Map();
    for (const src of sources) {
      const { tf, total } = docTF.get(src.id);
      const vec = new Map();
      let sq = 0;
      for (const [tok, count] of tf.entries()) {
        const idf = Math.log((nDocs + 1) / ((df.get(tok) || 0) + 1)) + 1;
        const w = (count / total) * idf;
        vec.set(tok, w);
        sq += w * w;
      }
      const norm = Math.sqrt(sq) || 1;
      for (const [tok, w] of vec.entries()) vec.set(tok, w / norm);
      vectors.set(src.id, vec);
    }
    tfidfCache = { df, vectors, nDocs };

    // Conceptos activos
    const conceptMap = new Map();
    for (const src of sources) {
      src.concepts = detectConcepts(src.text);
      src.connectors = detectConnectors(src.text);
      src.words = src.text.trim().split(/\s+/).filter(Boolean).length;
      for (const cid of src.concepts) {
        if (!conceptMap.has(cid)) conceptMap.set(cid, []);
        conceptMap.get(cid).push(src.id);
      }
    }

    state.activeConcepts = CONCEPT_DEFS
      .filter((c) => conceptMap.has(c.id))
      .map((c) => ({ ...c, fileIds: conceptMap.get(c.id) }));

    // Aristas: file <-> concept + puentes directos file <-> file de alta afinidad
    const edges = [];
    const edgeSet = new Set();

    // 1. Todas las sinapsis archivo ↔ concepto descubierto
    for (const src of sources) {
      for (const cid of src.concepts) {
        const key = makeEdgeKey(src.id, cid);
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edges.push({
            key,
            a: src.id,
            b: cid,
            type: 'file-concept',
            weight: 1,
            score: 0.92,
            sharedLabels: [CONCEPT_DEFS.find((d) => d.id === cid)?.label || cid],
            connector: null
          });
        }
      }
    }

    // 2. Puentes inter-archivo de contraste o afinidad alta (TF-IDF + conceptos compartidos)
    const fileCandidates = [];
    for (let i = 0; i < sources.length; i++) {
      for (let j = i + 1; j < sources.length; j++) {
        const a = sources[i];
        const b = sources[j];
        const va = vectors.get(a.id);
        const vb = vectors.get(b.id);
        let dot = 0;
        for (const [tok, wa] of va.entries()) {
          if (vb.has(tok)) dot += wa * vb.get(tok);
        }
        const shared = a.concepts.filter((cid) => b.concepts.includes(cid));
        const score = dot * 0.62 + Math.min(1, shared.length / 3) * 0.38;
        const crossUnit = a.unit !== b.unit;
        if ((crossUnit && shared.length >= 1) || (!crossUnit && score >= 0.34)) {
          fileCandidates.push({
            key: makeEdgeKey(a.id, b.id),
            a: a.id,
            b: b.id,
            type: a.connectors.length || b.connectors.length ? 'contrast' : 'file-file',
            weight: crossUnit ? 0.55 : 0.72,
            score: Number(Math.min(0.99, score + 0.14).toFixed(2)),
            sharedLabels: shared.map((cid) => CONCEPT_DEFS.find((d) => d.id === cid)?.label || cid),
            connector: a.connectors[0] || b.connectors[0] || null,
            crossUnit
          });
        }
      }
    }
    fileCandidates.sort((x, y) => y.score - x.score);
    const maxFileBridges = 8;
    for (const fc of fileCandidates.slice(0, maxFileBridges)) {
      if (!edgeSet.has(fc.key)) {
        edgeSet.add(fc.key);
        edges.push(fc);
      }
    }

    state.edges = edges;

    // Grados (conexiones) por archivo y por concepto
    const degreeMap = new Map();
    for (const e of edges) {
      degreeMap.set(e.a, (degreeMap.get(e.a) || 0) + 1);
      degreeMap.set(e.b, (degreeMap.get(e.b) || 0) + 1);
    }
    for (const src of sources) src.degree = degreeMap.get(src.id) || 0;
    for (const c of state.activeConcepts) c.degree = degreeMap.get(c.id) || 0;

    // Resumen por unidad
    state.units = UNIT_DEFS.map((u) => {
      const files = sources.filter((s) => s.unit === u.id);
      return { ...u, files, fileCount: files.length };
    });

    // Integridad matemática estricta
    const totalFromUnits = state.units.reduce((sum, u) => sum + u.fileCount, 0);
    console.assert(totalFromUnits === state.sources.length, `Suma de unidades (${totalFromUnits}) !== total (${state.sources.length})`);
    console.assert(edgeSet.size === state.edges.length, 'Aristas duplicadas detectadas');
    console.assert(state.edges.every((e) => e.a !== e.b), 'Auto-bucle detectado');

    // Sincronizar física del cerebro
    syncGraphNodes();
    if (state.draftText.trim()) analyzeDraftText(state.draftText);
    if (state.query.trim()) executeSearch(state.query, state.searchMode, false);
  }

  function scoreTextAgainstCorpus(rawText) {
    const baseTokens = tokenize(rawText);
    const expanded = new Set(baseTokens);
    const translations = [];

    for (const tok of baseTokens) {
      const syns = SYNONYM_MAP[tok];
      if (syns) {
        expanded.add(tok);
        const topMatched = [];
        for (const s of syns) {
          expanded.add(normalize(s));
          if (topMatched.length < 3) topMatched.push(s);
        }
        if (topMatched.length) translations.push({ from: tok, to: topMatched });
      }
    }

    const qVec = new Map();
    let qSq = 0;
    for (const tok of expanded) {
      const isBase = baseTokens.includes(tok);
      const idf = Math.log((tfidfCache.nDocs + 1) / ((tfidfCache.df.get(tok) || 0) + 1)) + 1;
      const w = (isBase ? 1.25 : 0.85) * idf;
      qVec.set(tok, w);
      qSq += w * w;
    }
    const qNorm = Math.sqrt(qSq) || 1;
    for (const [tok, w] of qVec.entries()) qVec.set(tok, w / qNorm);

    const detectedConcepts = new Set(detectConcepts(rawText));
    const normRaw = normalize(rawText);
    for (const c of CONCEPT_DEFS) {
      if (c.terms.some((t) => [...expanded].some((tok) => normalize(t).includes(tok) && tok.length >= 4))) {
        detectedConcepts.add(c.id);
      }
    }

    const fileScores = [];
    for (const src of state.sources) {
      const dv = tfidfCache.vectors.get(src.id);
      let dot = 0;
      for (const [tok, qw] of qVec.entries()) {
        if (dv.has(tok)) dot += qw * dv.get(tok);
      }
      const conceptOverlap = src.concepts.filter((cid) => detectedConcepts.has(cid)).length;
      const directWordHits = baseTokens.filter((tok) => tok.length >= 4 && normalize(src.text).includes(tok)).length;
      const totalScore = Math.min(0.97, dot * 0.65 + conceptOverlap * 0.16 + directWordHits * 0.12);
      if (totalScore >= 0.16 || conceptOverlap >= 1) {
        fileScores.push({
          id: src.id,
          score: totalScore,
          pct: Math.min(98, Math.max(42, Math.round(totalScore * 112))),
          sharedConcepts: src.concepts.filter((cid) => detectedConcepts.has(cid))
        });
      }
    }
    fileScores.sort((a, b) => b.score - a.score);

    // También incluir conceptos que aparecen en los top archivos
    const finalConcepts = new Set();
    for (const cid of detectedConcepts) {
      if (state.activeConcepts.some((c) => c.id === cid)) finalConcepts.add(cid);
    }
    if (normRaw.includes('legajo') || normRaw.includes('duplicad')) {
      if (state.activeConcepts.some((c) => c.id === 'c-colisiones')) finalConcepts.add('c-colisiones');
      if (state.activeConcepts.some((c) => c.id === 'c-clave-dup')) finalConcepts.add('c-clave-dup');
    }

    return {
      fileScores: fileScores.slice(0, 5),
      conceptIds: [...finalConcepts],
      translations,
      baseTokens
    };
  }

  /* =================================================================
   * 5. Motor Gráfico Force-Directed en <canvas> (60fps, High-DPI)
   * ================================================================= */
  const canvas = document.getElementById('brainCanvas');
  const ctx = canvas.getContext('2d');

  // Nodos físicos persistentes por ID para animar con elasticidad real
  const nodePool = new Map();
  let graphNodes = [];
  let pulses = [];
  let shockwaves = [];
  let stars = [];

  // Cámara interactiva (pan + zoom suave)
  const cam = {
    x: 0,
    y: 0,
    zoom: 1,
    targetX: 0,
    targetY: 0,
    targetZoom: 1,
    width: 820,
    height: 820,
    dpr: 1
  };

  // Interacción pointer
  const pointer = {
    draggingNode: null,
    panning: false,
    lastX: 0,
    lastY: 0,
    downX: 0,
    downY: 0,
    moved: false,
    activeId: null
  };

  // Draft live node (cuando escribe en vivo)
  const draftNode = {
    active: false,
    x: 0,
    y: 220,
    vx: 0,
    vy: 0
  };

  // Anclas orgánicas de cerebro (dos hemisferios + puente superior + tallo U4)
  const LOBE_ANCHORS = {
    U1: { x: -275, y: 38 },   // Hemisferio izquierdo (Tablas Hash)
    U2: { x: 0, y: -175 },    // Puente superior (Árboles AVL / B-Trees)
    U3: { x: 275, y: 38 },    // Hemisferio derecho (Grafos)
    U4: { x: 0, y: 215 }      // Tallo neural inferior (Prog. Dinámica)
  };

  function seedStars() {
    stars = [];
    for (let i = 0; i < 64; i++) {
      // Distribución determinista ligera
      const a = Math.sin(i * 12.9898) * 43758.5453;
      const b = Math.sin(i * 78.233) * 43758.5453;
      const c = Math.sin(i * 39.425) * 43758.5453;
      const rx = (a - Math.floor(a)) * 2 - 1;
      const ry = (b - Math.floor(b)) * 2 - 1;
      const rz = c - Math.floor(c);
      stars.push({
        x: rx * 560,
        y: ry * 420,
        r: 0.6 + rz * 1.3,
        phase: rz * Math.PI * 2,
        speed: 0.004 + rz * 0.01,
        tint: i % 5 === 0 ? '#A855F7' : i % 3 === 0 ? '#22D3EE' : '#94A3B8'
      });
    }
  }

  function deterministicOffset(id, idx, radius) {
    let hash = 0;
    for (let i = 0; i < id.length; i++) hash = ((hash << 5) - hash + id.charCodeAt(i)) | 0;
    const angle = ((Math.abs(hash) % 360) * Math.PI) / 180 + idx * 0.72;
    return {
      dx: Math.cos(angle) * radius,
      dy: Math.sin(angle) * (radius * 0.84)
    };
  }

  function syncGraphNodes() {
    const aliveIds = new Set();
    const newNodes = [];

    // 1. Nodos de archivos (PDF / Nota)
    const unitBuckets = { U1: 0, U2: 0, U3: 0, U4: 0 };
    for (const src of state.sources) {
      aliveIds.add(src.id);
      const anchor = LOBE_ANCHORS[src.unit] || LOBE_ANCHORS.U4;
      const idx = unitBuckets[src.unit]++;
      let n = nodePool.get(src.id);
      if (!n) {
        const off = deterministicOffset(src.id, idx, src.unit === 'U4' ? 36 : 112);
        n = {
          id: src.id,
          kind: 'file',
          format: src.format,
          unit: src.unit,
          label: src.shortTitle || shortLabelForTitle(src.title),
          fullTitle: src.title,
          x: anchor.x + off.dx,
          y: anchor.y + off.dy,
          vx: 0,
          vy: 0,
          radius: 13.5,
          degree: src.degree || 1,
          birthTime: performance.now()
        };
        nodePool.set(src.id, n);
      } else {
        n.unit = src.unit;
        n.degree = src.degree || 1;
        n.label = src.shortTitle || shortLabelForTitle(src.title);
      }
      newNodes.push(n);
    }

    // 2. Nodos de Concepto / Intención (auto-descubiertos)
    const cBuckets = { U1: 0, U2: 0, U3: 0, U4: 0 };
    for (const c of state.activeConcepts) {
      aliveIds.add(c.id);
      const anchor = LOBE_ANCHORS[c.unit] || LOBE_ANCHORS.U4;
      const idx = cBuckets[c.unit]++;
      let n = nodePool.get(c.id);
      const hubRadius = Math.min(13.5, 7.2 + Math.max(1, c.degree || 1) * 1.45);
      if (!n) {
        const off = deterministicOffset(c.id, idx + 2, c.unit === 'U4' ? 88 : 90);
        n = {
          id: c.id,
          kind: 'concept',
          unit: c.unit,
          label: c.label,
          fullTitle: c.label,
          x: anchor.x + off.dx * 0.85,
          y: anchor.y + off.dy * 0.85,
          vx: 0,
          vy: 0,
          radius: hubRadius,
          degree: c.degree || 1,
          birthTime: performance.now()
        };
        nodePool.set(c.id, n);
      } else {
        n.degree = c.degree || 1;
        n.radius = hubRadius;
      }
      newNodes.push(n);
    }

    // Limpiar nodos removidos (al restablecer)
    for (const key of [...nodePool.keys()]) {
      if (!aliveIds.has(key)) nodePool.delete(key);
    }

    graphNodes = newNodes;
    syncPulses();
  }

  function syncPulses() {
    pulses = [];
    for (let i = 0; i < state.edges.length; i++) {
      const e = state.edges[i];
      const count = e.type === 'file-concept' ? 1 : 2;
      for (let k = 0; k < count; k++) {
        pulses.push({
          edgeKey: e.key,
          t: ((i * 0.37 + k * 0.5) % 1),
          speed: 0.0028 + ((i * 13 + k * 7) % 5) * 0.00055,
          dir: (i + k) % 2 === 0 ? 1 : -1
        });
      }
    }
  }

  function spawnShockwave(x, y, color = '#22D3EE', maxR = 340) {
    shockwaves.push({
      x,
      y,
      r: 8,
      maxR,
      color,
      alpha: 0.92,
      lineWidth: 2.6
    });
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cam.width = rect.width;
    cam.height = rect.height;
    cam.dpr = dpr;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fitBrainScale(false);
  }

  function fitBrainScale(animate = true) {
    const visible = graphNodes.filter(isNodeVisible);
    let minX = -320, maxX = 320, minY = -240, maxY = 235;
    if (visible.length) {
      minX = Infinity; maxX = -Infinity; minY = Infinity; maxY = -Infinity;
      for (const n of visible) {
        if (n.x < minX) minX = n.x;
        if (n.x > maxX) maxX = n.x;
        if (n.y < minY) minY = n.y;
        if (n.y > maxY) maxY = n.y;
      }
      // Incluir área para U4 vacía, etiquetas de unidades y ancho real de nombres de archivo
      if (state.units.some((u) => u.id === 'U4' && u.fileCount === 0)) {
        maxY = Math.max(maxY, LOBE_ANCHORS.U4.y + 42);
      }
      minY = Math.min(minY, -295);
    }
    const narrow = cam.width < 520;
    const padX = narrow ? 96 : 126;
    const padTop = narrow ? 72 : 84;
    const padBottom = narrow ? 68 : 74;
    const spanX = Math.max(460, (maxX - minX) + padX * 2);
    const spanY = Math.max(420, (maxY - minY) + padTop + padBottom);
    const idealZoom = Math.max(0.36, Math.min(1.06, Math.min(cam.width / spanX, cam.height / spanY)));
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2 + (narrow ? 0 : 4);
    if (animate) {
      cam.targetX = centerX;
      cam.targetY = centerY;
      cam.targetZoom = idealZoom;
    } else {
      cam.x = centerX;
      cam.y = centerY;
      cam.zoom = idealZoom;
      cam.targetX = centerX;
      cam.targetY = centerY;
      cam.targetZoom = idealZoom;
    }
  }

  function worldToScreen(wx, wy) {
    return {
      x: (wx - cam.x) * cam.zoom + cam.width / 2,
      y: (wy - cam.y) * cam.zoom + cam.height / 2
    };
  }

  function screenToWorld(sx, sy) {
    return {
      x: (sx - cam.width / 2) / cam.zoom + cam.x,
      y: (sy - cam.height / 2) / cam.zoom + cam.y
    };
  }

  function isNodeVisible(n) {
    if (state.filter === 'concept') return n.kind === 'concept';
    if (state.filter === 'file') return n.kind === 'file';
    return true;
  }

  function getNeighbors(nodeId) {
    const set = new Set([nodeId]);
    for (const e of state.edges) {
      if (e.a === nodeId) set.add(e.b);
      if (e.b === nodeId) set.add(e.a);
    }
    return set;
  }

  function computeBezierCtrl(a, b, seedKey) {
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    let sign = 1;
    for (let i = 0; i < seedKey.length; i++) sign = (sign + seedKey.charCodeAt(i)) % 2 === 0 ? 1 : -1;
    const bend = Math.min(34, len * 0.14) * sign;
    return { cx: mx + nx * bend, cy: my + ny * bend };
  }

  function evalQuadBezier(a, ctrl, b, t) {
    const inv = 1 - t;
    return {
      x: inv * inv * a.x + 2 * inv * t * ctrl.cx + t * t * b.x,
      y: inv * inv * a.y + 2 * inv * t * ctrl.cy + t * t * b.y
    };
  }

  function stepPhysics() {
    const visible = graphNodes.filter(isNodeVisible);

    // 1. Repulsión elíptica suave (más espacio horizontal para etiquetas legibles)
    for (let i = 0; i < visible.length; i++) {
      const a = visible[i];
      for (let j = i + 1; j < visible.length; j++) {
        const b = visible[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const ex = dx * 0.68;
        const ey = dy * 1.05;
        let distSq = ex * ex + ey * ey;
        if (distSq < 1) {
          dx = 2;
          dy = 1;
          distSq = 3;
        }
        const dist = Math.sqrt(distSq);
        const minSpace = a.kind === 'file' && b.kind === 'file' ? 116 : 96;
        const repulse = dist < minSpace ? (minSpace - dist) * 0.052 + 520 / distSq : 1250 / distSq;
        const fx = (dx / (Math.hypot(dx, dy) || 1)) * repulse * 1.18;
        const fy = (dy / (Math.hypot(dx, dy) || 1)) * repulse * 0.92;
        if (pointer.draggingNode !== a) { a.vx -= fx; a.vy -= fy; }
        if (pointer.draggingNode !== b) { b.vx += fx; b.vy += fy; }
      }
    }

    // 2. Resortes elásticos por arista
    for (const e of state.edges) {
      const a = nodePool.get(e.a);
      const b = nodePool.get(e.b);
      if (!a || !b || !isNodeVisible(a) || !isNodeVisible(b)) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const sameLobe = a.unit === b.unit;
      const targetLen = e.type === 'file-concept' ? (sameLobe ? 108 : 195) : (sameLobe ? 152 : 265);
      const stiffness = e.type === 'file-concept' ? 0.009 : 0.0032;
      const force = (dist - targetLen) * stiffness;
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;
      if (pointer.draggingNode !== a) { a.vx += fx; a.vy += fy; }
      if (pointer.draggingNode !== b) { b.vx -= fx; b.vy -= fy; }
    }

    // 3. Anclaje orgánico de hemisferios para mantener la silueta de cerebro
    for (const n of visible) {
      if (pointer.draggingNode === n) continue;
      const anchor = LOBE_ANCHORS[n.unit] || LOBE_ANCHORS.U4;
      const pull = n.unit === 'U4' ? 0.015 : 0.009;
      n.vx += (anchor.x - n.x) * pull;
      n.vy += (anchor.y - n.y) * pull;

      // Damping suave (calma mística)
      n.vx *= 0.82;
      n.vy *= 0.82;

      // Tope de velocidad para evitar saltos bruscos
      const speed = Math.hypot(n.vx, n.vy);
      if (speed > 6.5) {
        n.vx = (n.vx / speed) * 6.5;
        n.vy = (n.vy / speed) * 6.5;
      }

      n.x += n.vx;
      n.y += n.vy;
    }

    // 4. Posicionar suavemente el nodo fantasma de nota en vivo
    if (draftNode.active) {
      let tx = 0;
      let ty = 175;
      const targets = [...state.draftMatches.conceptIds, ...state.draftMatches.fileScores.map((f) => f.id)];
      if (targets.length) {
        let sx = 0, sy = 0, c = 0;
        for (const id of targets) {
          const tn = nodePool.get(id);
          if (tn) { sx += tn.x; sy += tn.y; c++; }
        }
        if (c) {
          tx = sx / c;
          ty = Math.min(205, sy / c + 78);
        }
      }
      draftNode.x += (tx - draftNode.x) * 0.08;
      draftNode.y += (ty - draftNode.y) * 0.08;
    }

    // 5. Interpolación suave de cámara
    cam.x += (cam.targetX - cam.x) * 0.14;
    cam.y += (cam.targetY - cam.y) * 0.14;
    cam.zoom += (cam.targetZoom - cam.zoom) * 0.14;
  }

  function drawNebula(timeSec) {
    // Fondo obsidiana profunda
    ctx.fillStyle = '#080A10';
    ctx.fillRect(0, 0, cam.width, cam.height);

    // 3 halos radiales sutiles que evocan un cerebro/constelación viva
    const breathe = 1 + Math.sin(timeSec * 0.55) * 0.04;
    const drawCloud = (wx, wy, radius, color) => {
      const p = worldToScreen(wx, wy);
      const r = radius * cam.zoom * breathe;
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'rgba(8, 10, 16, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    drawCloud(-265, 28, 320, 'rgba(34, 211, 238, 0.095)');
    drawCloud(0, -135, 340, 'rgba(168, 85, 247, 0.11)');
    drawCloud(265, 28, 315, 'rgba(168, 85, 247, 0.09)');
    if (state.units.some((u) => u.id === 'U4' && u.fileCount > 0)) {
      drawCloud(0, 200, 235, 'rgba(52, 211, 153, 0.1)');
    }

    // Silueta orbital ultra-sutil de fondo (enmarca el cerebro de manera mística)
    const center = worldToScreen(0, -4);
    ctx.save();
    ctx.translate(center.x, center.y);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.075)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 415 * cam.zoom, 280 * cam.zoom, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([4, 8]);
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.1)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 305 * cam.zoom, 206 * cam.zoom, -0.06, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Partículas/estrellas suaves
    for (const s of stars) {
      const sp = worldToScreen(s.x, s.y);
      if (sp.x < -10 || sp.x > cam.width + 10 || sp.y < -10 || sp.y > cam.height + 10) continue;
      const alpha = 0.16 + 0.18 * (0.5 + 0.5 * Math.sin(timeSec * 1.1 + s.phase));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawLabelsForUnits() {
    const narrow = cam.width < 520;
    ctx.save();
    ctx.font = narrow ? '600 9px "JetBrains Mono", monospace' : '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (const u of state.units) {
      const anchor = LOBE_ANCHORS[u.id];
      const offsetY = u.id === 'U2' ? -298 : u.id === 'U4' ? 285 : 196;
      if (u.id === 'U4' && u.fileCount === 0) {
        const sp = worldToScreen(anchor.x, anchor.y + (narrow ? 68 : 8));
        const pillW = narrow ? 132 : 172;
        const pillH = narrow ? 26 : 32;
        ctx.fillStyle = 'rgba(245, 158, 11, 0.12)';
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.38)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.roundRect(sp.x - pillW / 2, sp.y - pillH / 2, pillW, pillH, 999);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#FCD34D';
        ctx.fillText(narrow ? 'U4 · SIN APUNTES' : 'U4 · SIN APUNTES AÚN', sp.x, sp.y + 3);
      } else {
        const sp = worldToScreen(anchor.x, u.id === 'U2' ? offsetY : u.id === 'U4' ? offsetY : anchor.y + offsetY);
        ctx.fillStyle = 'rgba(165, 180, 207, 0.54)';
        const lbl = narrow ? `${u.code} · ${u.name.split(' ')[0].toUpperCase()}` : `${u.code} · ${u.name.toUpperCase()}`;
        ctx.fillText(lbl, sp.x, sp.y);
      }
    }
    ctx.restore();
  }

  function renderFrame(ts) {
    const timeSec = ts * 0.001;
    stepPhysics();
    drawNebula(timeSec);

    // Determinar conjunto activo/resaltado (hover > búsqueda > selección)
    const sr = state.searchResult;
    const isExactZero = sr && sr.mode === 'exact' && sr.exactMatches.length === 0;
    const hasSearchHits = sr && (
      (sr.mode === 'intent' && sr.hitFileIds.size > 0) ||
      (sr.mode === 'exact' && sr.exactMatches.length > 0)
    );

    const activeHover = state.hoveredNodeId;
    const hoverNeighbors = activeHover ? getNeighbors(activeHover) : null;
    const selectedNeighbors = state.selectedNodeId ? getNeighbors(state.selectedNodeId) : null;

    // Etiquetas sutiles de lóbulos
    drawLabelsForUnits();

    // Dibujar aristas curvas Bézier luminosas
    ctx.save();
    for (const e of state.edges) {
      const a = nodePool.get(e.a);
      const b = nodePool.get(e.b);
      if (!a || !b || !isNodeVisible(a) || !isNodeVisible(b)) continue;

      const pa = worldToScreen(a.x, a.y);
      const pb = worldToScreen(b.x, b.y);
      const ctrlW = computeBezierCtrl(a, b, e.key);
      const pc = worldToScreen(ctrlW.cx, ctrlW.cy);

      const isHoverEdge = activeHover && (e.a === activeHover || e.b === activeHover);
      const isSearchEdge = hasSearchHits && sr.routeNodeIds.has(e.a) && sr.routeNodeIds.has(e.b);
      const isSelectedEdge = state.selectedNodeId && (e.a === state.selectedNodeId || e.b === state.selectedNodeId);

      let alpha = 0.36;
      let width = e.type === 'file-concept' ? 1.25 : 1.5;
      let color = e.type === 'contrast' ? '#FB7185' : e.type === 'file-file' ? '#22D3EE' : '#8B5CF6';

      if (isExactZero) {
        alpha = 0.06;
      } else if (activeHover) {
        if (isHoverEdge) {
          alpha = 0.94;
          width = 2.4;
          color = e.type === 'contrast' ? '#FDA4AF' : '#22D3EE';
        } else {
          alpha = 0.07;
        }
      } else if (hasSearchHits) {
        if (isSearchEdge) {
          alpha = 0.96;
          width = 2.5;
          color = '#22D3EE';
        } else {
          alpha = 0.08;
        }
      } else if (isSelectedEdge) {
        alpha = 0.72;
        width = 2;
        color = e.type === 'contrast' ? '#FB7185' : '#22D3EE';
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (e.type === 'contrast') ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.quadraticCurveTo(pc.x, pc.y, pb.x, pb.y);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // Hilos punteados dorados EN VIVO mientras se escribe en el editor derecho
    if (draftNode.active) {
      const pd = worldToScreen(draftNode.x, draftNode.y);
      const targets = [
        ...state.draftMatches.conceptIds.map((id) => ({ id, color: '#A855F7' })),
        ...state.draftMatches.fileScores.map((f) => ({ id: f.id, color: '#F59E0B' }))
      ];
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.lineDashOffset = -timeSec * 36;
      ctx.lineWidth = 1.8;
      for (const t of targets) {
        const tn = nodePool.get(t.id);
        if (!tn || !isNodeVisible(tn)) continue;
        const pt = worldToScreen(tn.x, tn.y);
        const ctrlW = computeBezierCtrl(draftNode, tn, `draft__${t.id}`);
        const pc = worldToScreen(ctrlW.cx, ctrlW.cy);
        ctx.strokeStyle = t.color;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.moveTo(pd.x, pd.y);
        ctx.quadraticCurveTo(pc.x, pc.y, pt.x, pt.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Pulsos de luz viajando a lo largo de las sinapsis
    if (!isExactZero) {
      for (const p of pulses) {
        const e = state.edges.find((ed) => ed.key === p.edgeKey);
        if (!e) continue;
        const a = nodePool.get(e.a);
        const b = nodePool.get(e.b);
        if (!a || !b || !isNodeVisible(a) || !isNodeVisible(b)) continue;

        const isHoverEdge = activeHover && (e.a === activeHover || e.b === activeHover);
        const isSearchEdge = hasSearchHits && sr.routeNodeIds.has(e.a) && sr.routeNodeIds.has(e.b);
        const isSelEdge = state.selectedNodeId && (e.a === state.selectedNodeId || e.b === state.selectedNodeId);

        const speedMult = isHoverEdge || isSearchEdge ? 2.4 : isSelEdge ? 1.5 : 1;
        p.t += p.speed * speedMult * p.dir;
        if (p.t > 1) p.t -= 1;
        if (p.t < 0) p.t += 1;

        if (activeHover && !isHoverEdge) continue;
        if (hasSearchHits && !isSearchEdge) continue;

        const ctrlW = computeBezierCtrl(a, b, e.key);
        const posW = evalQuadBezier(a, ctrlW, b, p.t);
        const sp = worldToScreen(posW.x, posW.y);
        const bright = isHoverEdge || isSearchEdge;
        const pColor = e.type === 'contrast' ? '#FDA4AF' : bright ? '#67E8F9' : '#C084FC';
        const pr = bright ? 3.2 : 1.9;

        ctx.save();
        const g = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, pr * 3.1);
        g.addColorStop(0, pColor);
        g.addColorStop(1, 'rgba(34,211,238,0)');
        ctx.fillStyle = g;
        ctx.globalAlpha = bright ? 0.92 : 0.48;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, pr * 3.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F8FAFC';
        ctx.globalAlpha = bright ? 0.95 : 0.55;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, bright ? 1.5 : 0.95, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Ondas expansivas luminosas (búsqueda por intención / inyección Teórica 4 / nota guardada)
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += (sw.maxR - sw.r) * 0.048 + 1.8;
      sw.alpha -= 0.015;
      if (sw.alpha <= 0 || sw.r >= sw.maxR) {
        shockwaves.splice(i, 1);
        continue;
      }
      const sp = worldToScreen(sw.x, sw.y);
      ctx.save();
      ctx.strokeStyle = sw.color;
      ctx.globalAlpha = Math.max(0, sw.alpha);
      ctx.lineWidth = sw.lineWidth;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sw.r * cam.zoom, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Dibujar nodos (conceptos primero, archivos encima)
    const orderedNodes = [...graphNodes]
      .filter(isNodeVisible)
      .sort((a, b) => (a.kind === 'file' ? 1 : 0) - (b.kind === 'file' ? 1 : 0));

    for (const n of orderedNodes) {
      const sp = worldToScreen(n.x, n.y);
      const isHovered = activeHover === n.id;
      const isSelected = state.selectedNodeId === n.id;
      const isNew = state.newlyAddedIds.has(n.id);
      const isSearchHit = hasSearchHits && sr.routeNodeIds.has(n.id);

      let alpha = 1;
      if (isExactZero) alpha = 0.2;
      else if (activeHover) alpha = hoverNeighbors.has(n.id) ? 1 : 0.17;
      else if (hasSearchHits) alpha = isSearchHit ? 1 : 0.19;
      else if (selectedNeighbors && !selectedNeighbors.has(n.id) && !isSelected) alpha = 0.95;

      const age = Math.min(1, (ts - n.birthTime) / 480);
      const scalePop = 0.65 + 0.35 * age;
      const r = n.radius * Math.max(0.75, Math.min(1.12, cam.zoom)) * scalePop;

      // Color semántico del nodo
      let mainColor = '#A855F7'; // Concepto
      let labelColor = '#E9D5FF';
      if (n.kind === 'file') {
        if (isNew) {
          mainColor = '#34D399';
          labelColor = '#A7F3D0';
        } else if (n.format === 'pdf') {
          mainColor = '#22D3EE';
          labelColor = '#E0F2FE';
        } else {
          mainColor = '#F59E0B';
          labelColor = '#FEF3C7';
        }
      }
      if (isSearchHit) mainColor = isNew ? '#34D399' : n.kind === 'concept' ? '#C084FC' : '#22D3EE';

      ctx.save();
      ctx.globalAlpha = alpha;

      // Halo místico radial suave
      const haloMult = isHovered || isSelected || isSearchHit ? 3.8 : n.kind === 'concept' ? 3.2 : 2.6;
      const halo = ctx.createRadialGradient(sp.x, sp.y, r * 0.2, sp.x, sp.y, r * haloMult);
      halo.addColorStop(0, hexToRgba(mainColor, isHovered || isSearchHit ? 0.54 : n.kind === 'concept' ? 0.38 : 0.25));
      halo.addColorStop(1, hexToRgba(mainColor, 0));
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, r * haloMult, 0, Math.PI * 2);
      ctx.fill();

      if (n.kind === 'concept') {
        // Orbe luminoso de Concepto / Intención
        ctx.fillStyle = mainColor;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
        ctx.fill();

        // Núcleo blanco astral
        ctx.fillStyle = '#F5F3FF';
        ctx.beginPath();
        ctx.arc(sp.x - r * 0.22, sp.y - r * 0.22, r * 0.34, 0, Math.PI * 2);
        ctx.fill();

        if (isSelected || isHovered) {
          ctx.strokeStyle = '#F8FAFC';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, r + 4.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        // Nodo de Archivo (anillo cian/ámbar/esmeralda sobre núcleo obsidiana)
        ctx.fillStyle = '#0D1320';
        ctx.strokeStyle = mainColor;
        ctx.lineWidth = isSelected || isHovered || isSearchHit ? 2.6 : 1.9;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Mini glifo geométrico de documento dentro del anillo
        const gw = r * 0.52;
        const gh = r * 0.66;
        ctx.strokeStyle = mainColor;
        ctx.lineWidth = 1.25;
        ctx.strokeRect(sp.x - gw / 2, sp.y - gh / 2, gw, gh);
        ctx.beginPath();
        ctx.moveTo(sp.x - gw * 0.26, sp.y - gh * 0.14);
        ctx.lineTo(sp.x + gw * 0.26, sp.y - gh * 0.14);
        ctx.moveTo(sp.x - gw * 0.26, sp.y + gh * 0.16);
        ctx.lineTo(sp.x + gw * 0.18, sp.y + gh * 0.16);
        ctx.stroke();

        if (isSelected || isHovered) {
          ctx.strokeStyle = '#F8FAFC';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, r + 5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // En pantallas angostas (<520px) mostrar siempre nombres de archivos + nodo activo/búsqueda para evitar solapamientos
      const isNarrow = cam.width < 520;
      const showLabel = !isNarrow || n.kind === 'file' || isSelected || isHovered || isSearchHit || (activeHover && hoverNeighbors.has(n.id));
      if (showLabel) {
        const fontSize = isNarrow ? 9.5 : n.kind === 'file' ? 11 : 10.5;
        ctx.font = `${n.kind === 'file' ? '600' : '500'} ${fontSize}px "Plus Jakarta Sans", sans-serif`;
        const label = isNarrow && n.label.length > 15 ? `${n.label.slice(0, 14)}…` : n.label;
        const metrics = ctx.measureText(label);
        const pw = metrics.width + 10;
        const ph = isNarrow ? 15 : 17;
        const lx = sp.x;
        const ly = sp.y + r + (isNarrow ? 12 : 14);

        ctx.fillStyle = isHovered || isSelected || isSearchHit ? 'rgba(14, 18, 27, 0.96)' : 'rgba(8, 10, 16, 0.8)';
        ctx.beginPath();
        ctx.roundRect(lx - pw / 2, ly - ph / 2, pw, ph, 4);
        ctx.fill();

        if (isHovered || isSelected || isSearchHit) {
          ctx.strokeStyle = hexToRgba(mainColor, 0.55);
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = labelColor;
        ctx.fillText(label, lx, ly + 0.5);
      }

      ctx.restore();
    }

    // Dibujar nodo borrador en vivo (si el usuario está escribiendo)
    if (draftNode.active) {
      const pd = worldToScreen(draftNode.x, draftNode.y);
      const pulseR = 16 + Math.sin(timeSec * 5) * 3;
      ctx.save();
      const hg = ctx.createRadialGradient(pd.x, pd.y, 2, pd.x, pd.y, 44);
      hg.addColorStop(0, 'rgba(245, 158, 11, 0.35)');
      hg.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.arc(pd.x, pd.y, 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(pd.x, pd.y, pulseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(pd.x, pd.y, 5.5, 0, Math.PI * 2);
      ctx.fill();

      const lbl = state.draftTitle ? shortLabelForTitle(state.draftTitle) : 'nota en vivo';
      ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
      const w = ctx.measureText(lbl).width + 12;
      ctx.fillStyle = 'rgba(23, 21, 15, 0.94)';
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(pd.x - w / 2, pd.y + pulseR + 5, w, 18, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FDE68A';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, pd.x, pd.y + pulseR + 14.5);
      ctx.restore();
    }

    requestAnimationFrame(renderFrame);
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function findNodeAtScreen(sx, sy) {
    const w = screenToWorld(sx, sy);
    let hit = null;
    let minD = Infinity;
    for (const n of graphNodes) {
      if (!isNodeVisible(n)) continue;
      const d = Math.hypot(w.x - n.x, w.y - n.y);
      const hitRadius = n.radius + 12;
      if (d <= hitRadius && d < minD) {
        minD = d;
        hit = n;
      }
    }
    return hit;
  }

  function bindCanvasEvents() {
    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      pointer.activeId = e.pointerId;
      pointer.downX = sx;
      pointer.downY = sy;
      pointer.lastX = sx;
      pointer.lastY = sy;
      pointer.moved = false;

      const node = findNodeAtScreen(sx, sy);
      if (node) {
        pointer.draggingNode = node;
        canvas.classList.add('is-grabbing');
      } else {
        pointer.panning = true;
        canvas.classList.add('is-grabbing');
      }
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const dx = sx - pointer.lastX;
      const dy = sy - pointer.lastY;
      pointer.lastX = sx;
      pointer.lastY = sy;

      if (Math.hypot(sx - pointer.downX, sy - pointer.downY) > 4) pointer.moved = true;

      if (pointer.draggingNode) {
        const w = screenToWorld(sx, sy);
        pointer.draggingNode.x = w.x;
        pointer.draggingNode.y = w.y;
        pointer.draggingNode.vx = 0;
        pointer.draggingNode.vy = 0;
        return;
      }

      if (pointer.panning) {
        cam.x -= dx / cam.zoom;
        cam.y -= dy / cam.zoom;
        cam.targetX = cam.x;
        cam.targetY = cam.y;
        return;
      }

      const hovered = findNodeAtScreen(sx, sy);
      state.hoveredNodeId = hovered ? hovered.id : null;
      canvas.classList.toggle('is-hovering-node', Boolean(hovered));
    });

    const endPointer = (e) => {
      if (pointer.draggingNode && !pointer.moved) {
        const clicked = pointer.draggingNode;
        selectNode(clicked.id, true);
      }
      pointer.draggingNode = null;
      pointer.panning = false;
      canvas.classList.remove('is-grabbing');
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    };

    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);
    canvas.addEventListener('pointerleave', () => {
      if (!pointer.draggingNode) state.hoveredNodeId = null;
    });

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 1.12 : 0.89;
      cam.targetZoom = Math.max(0.45, Math.min(2.3, cam.targetZoom * delta));
    }, { passive: false });

    canvas.addEventListener('dblclick', () => {
      fitBrainScale(true);
    });
  }

  /* =================================================================
   * 6. Búsqueda (Por intención vs Ctrl+F Exacto)
   * ================================================================= */
  function executeSearch(rawQuery, mode = state.searchMode, triggerWave = true) {
    const q = String(rawQuery || '').trim();
    state.query = q;
    state.searchMode = mode;

    const input = document.getElementById('intentInput');
    if (input.value !== rawQuery) input.value = rawQuery;
    document.getElementById('clearSearchBtn').classList.toggle('is-hidden', !q);

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      const active = btn.getAttribute('data-mode') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('.quick-chip').forEach((chip) => {
      chip.classList.toggle('is-active', normalize(chip.getAttribute('data-query')) === normalize(q) && Boolean(q));
    });

    if (!q) {
      state.searchResult = null;
      renderSearchBanner();
      renderVault();
      renderInspector();
      return;
    }

    if (mode === 'exact') {
      const normQ = normalize(q);
      // Extraer palabra clave distintiva para el mensaje honesto
      const tokens = tokenize(q);
      const exactMatches = state.sources.filter((s) => {
        const hay = normalize(s.text + ' ' + s.title);
        return hay.includes(normQ) || (tokens.length > 0 && tokens.every((t) => hay.includes(t)));
      });

      const missingTokens = tokens.filter((t) => !state.sources.some((s) => normalize(s.text).includes(t)));
      const missingWord = missingTokens[missingTokens.length - 1] || tokens[tokens.length - 1] || q;
      const routeNodeIds = new Set(exactMatches.map((s) => s.id));
      state.searchResult = {
        mode: 'exact',
        query: q,
        missingWord,
        exactMatches,
        hitFileIds: routeNodeIds,
        routeNodeIds
      };
    } else {
      const scored = scoreTextAgainstCorpus(q);
      const hitFileIds = new Set(scored.fileScores.map((f) => f.id));
      const routeNodeIds = new Set([...hitFileIds, ...scored.conceptIds]);
      state.searchResult = {
        mode: 'intent',
        query: q,
        fileScores: scored.fileScores,
        conceptIds: scored.conceptIds,
        translations: scored.translations,
        baseTokens: scored.baseTokens,
        hitFileIds,
        routeNodeIds
      };

      if (triggerWave && hitFileIds.size > 0) {
        spawnShockwave(0, 0, '#22D3EE', 420);
        setTimeout(() => spawnShockwave(0, 0, '#A855F7', 340), 110);
        // Centrar ligeramente si hay resultados
        state.inspectorTab = 'reader';
        updateInspectorTabs();
      }
    }

    renderSearchBanner();
    renderVault();
    renderInspector();
  }

  function renderSearchBanner() {
    const banner = document.getElementById('searchBanner');
    const sr = state.searchResult;
    if (!sr) {
      banner.classList.add('is-hidden');
      return;
    }
    banner.classList.remove('is-hidden', 'is-exact-zero', 'is-intent-hit');

    if (sr.mode === 'exact' && sr.exactMatches.length === 0) {
      banner.classList.add('is-exact-zero');
      banner.innerHTML = `
        <div class="banner-text">
          <strong>0 coincidencias exactas</strong>
          <span class="banner-sub">Ningún archivo contiene la palabra «${escapeHtml(sr.missingWord)}».</span>
        </div>
        <button type="button" class="btn-banner-cta" id="switchIntentCta">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2l1.3 3.7L13 7l-3.7 1.3L8 12l-1.3-3.7L3 7l3.7-1.3L8 2z"/></svg>
          <span>Activar búsqueda por intención</span>
        </button>
      `;
      document.getElementById('switchIntentCta').addEventListener('click', () => {
        executeSearch(sr.query, 'intent', true);
      });
    } else if (sr.mode === 'exact') {
      banner.classList.add('is-intent-hit');
      banner.innerHTML = `
        <div class="banner-text">
          <strong>${sr.exactMatches.length} coincidencia${sr.exactMatches.length === 1 ? '' : 's'} literal${sr.exactMatches.length === 1 ? '' : 'es'}</strong>
          <span class="banner-sub">Modo Ctrl+F exacto activo.</span>
        </div>
        <button type="button" class="btn-banner-ghost" id="clearBannerBtn">Limpiar</button>
      `;
      document.getElementById('clearBannerBtn').addEventListener('click', () => executeSearch('', state.searchMode));
    } else if (sr.hitFileIds.size === 0) {
      banner.classList.add('is-exact-zero');
      banner.innerHTML = `
        <div class="banner-text">
          <strong>Sin conexión clara en el corpus</strong>
          <span class="banner-sub">Probá «legajo», «rotaciones de altura» o «camino más corto».</span>
        </div>
        <button type="button" class="btn-banner-ghost" id="clearBannerBtn">Limpiar</button>
      `;
      document.getElementById('clearBannerBtn').addEventListener('click', () => executeSearch('', state.searchMode));
    } else {
      banner.classList.add('is-intent-hit');
      banner.innerHTML = `
        <div class="banner-text">
          <strong>Ruta semántica iluminada: ${sr.hitFileIds.size} archivos · ${sr.conceptIds.length} conceptos</strong>
          <span class="banner-sub">Abrí el Puente de Intención en el panel derecho.</span>
        </div>
        <button type="button" class="btn-banner-ghost" id="clearBannerBtn">Limpiar</button>
      `;
      document.getElementById('clearBannerBtn').addEventListener('click', () => executeSearch('', state.searchMode));
    }
  }

  /* =================================================================
   * 7. Renderizado de Bóveda Izquierda, HUD e Inspector Derecho
   * ================================================================= */
  function renderHUD() {
    const fileCount = state.sources.length;
    const conceptCount = state.activeConcepts.length;
    const totalNodes = fileCount + conceptCount;
    const edgeCount = state.edges.length;
    document.getElementById('brainMetrics').textContent = `${totalNodes} nodos · ${edgeCount} sinapsis`;
    document.getElementById('vaultStatsPill').textContent = `${fileCount} arch`;

    const coveredUnits = state.units.filter((u) => u.fileCount > 0).length;
    const emptyUnits = state.units.length - coveredUnits;
    document.getElementById('vaultSubText').textContent =
      emptyUnits > 0
        ? `${coveredUnits} unidades activas · ${emptyUnits} sin cubrir`
        : `Las ${state.units.length} unidades tienen apuntes`;

    const hasTeorica4 = state.sources.some((s) => s.id === SAMPLE_TEORICA_4.id);
    const injectBtn = document.getElementById('injectSampleBtn');
    const injectLabel = document.getElementById('injectSampleLabel');
    injectBtn.classList.toggle('is-done', hasTeorica4);
    injectLabel.textContent = hasTeorica4 ? 'Teórica 4.pdf conectada' : 'Inyectar Teórica 4.pdf';

    document.getElementById('resetCorpusBtn').classList.toggle('is-hidden', state.customIds.size === 0 && !state.confirmingReset);
  }

  function renderVault() {
    renderHUD();
    const tree = document.getElementById('vaultTree');
    const hitIds = state.searchResult ? state.searchResult.hitFileIds : new Set();

    const html = state.units.map((u) => {
      const badgeClass = u.fileCount === 0 ? 'folder-badge is-empty' : u.id === 'U4' ? 'folder-badge is-covered' : 'folder-badge';
      const badgeText = u.fileCount === 0 ? 'Sin apuntes' : `${u.fileCount}`;

      const itemsHtml = u.fileCount === 0
        ? `<div class="folder-empty-hint">Inyectá <strong>Teórica 4.pdf</strong> para activar U4.</div>`
        : u.files.map((f) => {
            const isSel = state.selectedNodeId === f.id && !state.searchResult;
            const isHit = hitIds.has(f.id);
            const isNew = state.newlyAddedIds.has(f.id);
            const isRev = state.reviewedIds.has(f.id);
            const iconCls = isNew ? 'is-new' : f.format === 'pdf' ? 'is-pdf' : 'is-note';
            const iconSvg = f.format === 'pdf'
              ? `<svg class="file-icon ${iconCls}" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 1.5H4a1 1 0 00-1 1v11a1 1 0 001 1h8a1 1 0 001-1V5.5L9 1.5z"/><path d="M9 1.5v4h4"/></svg>`
              : `<svg class="file-icon ${iconCls}" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h10v10H3z"/><path d="M5.5 6.5h5M5.5 9.5h3.5"/></svg>`;

            return `
              <button type="button" class="file-item ${isSel ? 'is-selected' : ''} ${isHit ? 'is-search-hit' : ''} ${isNew ? 'is-new' : ''}" data-file-id="${escapeHtml(f.id)}" title="${escapeHtml(f.title)}">
                <span class="file-item-left">
                  ${iconSvg}
                  <span class="file-name">${escapeHtml(f.title)}</span>
                </span>
                <span class="file-meta-right">
                  ${isRev ? '<i class="review-dot" title="Marcado para repasar"></i>' : ''}
                  <span class="file-count">${f.degree}</span>
                </span>
              </button>
            `;
          }).join('');

      return `
        <div class="vault-folder">
          <div class="folder-head">
            <span class="folder-title">
              <span class="folder-code">${u.code}</span>
              <span class="folder-title-text">${escapeHtml(u.name)}</span>
            </span>
            <span class="${badgeClass}">${badgeText}</span>
          </div>
          ${itemsHtml}
        </div>
      `;
    }).join('');

    // Confirmación inline de restablecer corpus (cero confirm() nativo)
    const confirmHtml = state.confirmingReset
      ? `
        <div class="inline-confirm" id="inlineResetConfirm">
          <span>¿Quitar las fuentes agregadas y volver al corpus inicial de 9 archivos?</span>
          <div class="inline-confirm-actions">
            <button type="button" class="btn-confirm-danger" id="confirmResetYes">Restablecer</button>
            <button type="button" class="btn-confirm-cancel" id="confirmResetNo">Cancelar</button>
          </div>
        </div>
      `
      : '';

    tree.innerHTML = confirmHtml + html;

    tree.querySelectorAll('.file-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-file-id');
        selectNode(id, true);
        if (window.innerWidth <= 768) setMobilePanel('inspector');
      });
    });

    if (state.confirmingReset) {
      document.getElementById('confirmResetYes').addEventListener('click', resetCorpusConfirmed);
      document.getElementById('confirmResetNo').addEventListener('click', () => {
        state.confirmingReset = false;
        renderVault();
      });
    }
  }

  function renderInspector() {
    const body = document.getElementById('readerTabBody');
    const sr = state.searchResult;

    // Prioridad 1: Puente de Intención cuando hay búsqueda activa por intención con resultados
    if (sr && sr.mode === 'intent' && sr.hitFileIds.size > 0 && state.inspectorTab === 'reader') {
      const topScore = sr.fileScores[0]?.pct || 84;
      const topConcepts = sr.conceptIds
        .map((id) => state.activeConcepts.find((c) => c.id === id))
        .filter(Boolean);

      const transHtml = sr.translations.length
        ? `<div class="translation-list">
            ${sr.translations.slice(0, 3).map((tr) => `
              <span class="translation-chip">${escapeHtml(tr.from)} → <em>${escapeHtml(tr.to.slice(0, 2).join(', '))}</em></span>
            `).join('')}
          </div>`
        : '';

      const quotesHtml = sr.fileScores.slice(0, 3).map((hit) => {
        const src = state.sources.find((s) => s.id === hit.id);
        if (!src) return '';
        const synTerms = sr.translations.flatMap((t) => t.to);
        const violetTerms = topConcepts.flatMap((c) => c.terms.slice(0, 2));
        return `
          <article class="quote-card">
            <div class="quote-source-row">
              <button type="button" class="quote-source-btn" data-jump-id="${escapeHtml(src.id)}">
                <span class="mono-pill ${src.format === 'pdf' ? 'is-cyan' : 'is-amber'}">${src.format.toUpperCase()}</span>
                <span>${escapeHtml(src.title)}</span>
              </button>
              <span class="score-mono">${hit.pct}% afin.</span>
            </div>
            <p class="quote-text">«${highlightExcerpt(src.text, [...sr.baseTokens, ...synTerms], violetTerms)}»</p>
          </article>
        `;
      }).join('');

      const jumpListHtml = [
        ...topConcepts.map((c) => ({ id: c.id, name: c.label, reason: 'Concepto puente auto-detectado', badge: 'Auto' })),
        ...sr.fileScores.map((h) => {
          const s = state.sources.find((x) => x.id === h.id);
          return s ? { id: s.id, name: s.title, reason: `${s.unit} · ${s.kind}`, badge: `${h.pct}%` } : null;
        }).filter(Boolean)
      ].map((item) => `
        <button type="button" class="neighbor-item" data-jump-id="${escapeHtml(item.id)}">
          <div class="neighbor-main">
            <span class="neighbor-name">${escapeHtml(item.name)}</span>
            <span class="neighbor-reason">${escapeHtml(item.reason)}</span>
          </div>
          <div class="neighbor-right">
            <span class="score-mono">${escapeHtml(item.badge)}</span>
            <span class="jump-label">Saltar a →</span>
          </div>
        </button>
      `).join('');

      body.innerHTML = `
        <div class="inspector-header-block">
          <div class="badge-row">
            <span class="mono-pill is-violet">INTENCIÓN DETECTADA</span>
            <span class="mono-pill is-cyan">${topScore}% afinidad</span>
          </div>
          <h2 class="inspector-heading">${escapeHtml(sr.query)}</h2>
        </div>

        <div class="reason-card is-cyan">
          <div class="reason-title">Por qué Trama los conectó</div>
          <p class="reason-text">Aunque no aparezcan las palabras literales de tu pregunta, el motor TF-IDF local expandió tu intención hacia conceptos compartidos entre apuntes y PDFs.</p>
          ${transHtml}
        </div>

        <div class="section-block">
          <div class="section-label">
            <span>Evidencia literal conectada</span>
            <span class="mono-pill">${Math.min(3, sr.fileScores.length)} citas</span>
          </div>
          ${quotesHtml}
        </div>

        <div class="section-block">
          <div class="section-label"><span>Nodos de esta ruta</span></div>
          <div class="neighbor-list">${jumpListHtml}</div>
        </div>
      `;
      bindJumpButtons(body);
      return;
    }

    // Prioridad 2: Búsqueda Ctrl+F exacta con 0 resultados
    if (sr && sr.mode === 'exact' && sr.exactMatches.length === 0) {
      body.innerHTML = `
        <div class="inspector-header-block">
          <div class="badge-row">
            <span class="mono-pill">CTRL+F EXACTO</span>
            <span class="mono-pill">0 resultados</span>
          </div>
          <h2 class="inspector-heading">Sin coincidencia literal</h2>
          <p class="inspector-lead">Ningún apunte ni PDF contiene la palabra «${escapeHtml(sr.missingWord)}». Por eso la búsqueda clásica te deja en blanco antes de rendir.</p>
        </div>
        <div class="empty-state-box">
          <span>Probá dejar que el cerebro busque por significado, sinónimos y conceptos relacionados.</span>
          <button type="button" class="btn-banner-cta" id="inspectorIntentBtn">Activar búsqueda por intención</button>
        </div>
      `;
      document.getElementById('inspectorIntentBtn').addEventListener('click', () => {
        executeSearch(sr.query, 'intent', true);
      });
      return;
    }

    // Prioridad 3: Nodo de Concepto seleccionado
    const concept = state.activeConcepts.find((c) => c.id === state.selectedNodeId);
    if (concept) {
      const linkedFiles = concept.fileIds
        .map((fid) => state.sources.find((s) => s.id === fid))
        .filter(Boolean);

      const quotesHtml = linkedFiles.map((src) => `
        <article class="quote-card">
          <div class="quote-source-row">
            <button type="button" class="quote-source-btn" data-jump-id="${escapeHtml(src.id)}">
              <span class="mono-pill ${src.format === 'pdf' ? 'is-cyan' : 'is-amber'}">${src.format.toUpperCase()}</span>
              <span>${escapeHtml(src.title)}</span>
            </button>
            <span class="score-mono">${src.unit}</span>
          </div>
          <p class="quote-text">«${highlightExcerpt(src.text, [], concept.terms)}»</p>
        </article>
      `).join('');

      body.innerHTML = `
        <div class="inspector-header-block">
          <div class="badge-row">
            <span class="mono-pill is-violet">CONCEPTO AUTO</span>
            <span class="mono-pill">${concept.unit}</span>
            <span class="mono-pill is-cyan">${linkedFiles.length} fuente${linkedFiles.length === 1 ? '' : 's'}</span>
          </div>
          <h2 class="inspector-heading">${escapeHtml(concept.label)}</h2>
          <p class="inspector-lead">${escapeHtml(concept.desc)}</p>
        </div>

        <div class="reason-card">
          <div class="reason-title">Por qué existe este nodo</div>
          <p class="reason-text">Trama leyó tus PDFs y apuntes y agrupó automáticamente las menciones relacionadas con «${escapeHtml(concept.terms.slice(0, 2).join('», «'))}» para unir ideas de distintas clases.</p>
        </div>

        <div class="section-block">
          <div class="section-label">
            <span>Fuentes conectadas</span>
            <span class="mono-pill">${linkedFiles.length}</span>
          </div>
          ${quotesHtml}
        </div>
      `;
      bindJumpButtons(body);
      return;
    }

    // Prioridad 4: Archivo seleccionado (PDF o Apunte)
    const file = state.sources.find((s) => s.id === state.selectedNodeId) || state.sources[0];
    if (!file) return;

    const isMarked = state.reviewedIds.has(file.id);
    const isNew = state.newlyAddedIds.has(file.id);
    const fileConcepts = file.concepts
      .map((cid) => state.activeConcepts.find((c) => c.id === cid))
      .filter(Boolean);

    const neighbors = state.edges
      .filter((e) => e.a === file.id || e.b === file.id)
      .map((e) => {
        const otherId = e.a === file.id ? e.b : e.a;
        const otherConcept = state.activeConcepts.find((c) => c.id === otherId);
        const otherFile = state.sources.find((s) => s.id === otherId);
        if (otherConcept) {
          return { id: otherConcept.id, name: otherConcept.label, reason: 'Concepto auto-detectado', badge: 'Auto' };
        }
        if (otherFile) {
          const pct = Math.round(e.score * 100);
          return {
            id: otherFile.id,
            name: otherFile.title,
            reason: e.connector ? `Contraste: «${e.connector}»` : `Comparte: ${e.sharedLabels.slice(0, 2).join(', ') || otherFile.unit}`,
            badge: `${pct}%`
          };
        }
        return null;
      })
      .filter(Boolean);

    const conceptTerms = fileConcepts.flatMap((c) => c.terms.slice(0, 2));

    body.innerHTML = `
      <div class="inspector-header-block">
        <div class="badge-row">
          <span class="mono-pill ${isNew ? 'is-emerald' : file.format === 'pdf' ? 'is-cyan' : 'is-amber'}">${file.format.toUpperCase()}</span>
          <span class="mono-pill">${file.unit}</span>
          <span class="mono-pill">${file.degree} conex</span>
          ${isNew ? '<span class="mono-pill is-emerald">Recién agregado</span>' : ''}
        </div>
        <h2 class="inspector-heading">${escapeHtml(file.title)}</h2>
        <p class="inspector-lead">${escapeHtml(file.kind)} · ${escapeHtml(file.date)} · ${file.words} palabras indexadas localmente.</p>
      </div>

      <div class="reader-actions-row">
        <button type="button" class="btn-review-toggle ${isMarked ? 'is-marked' : ''}" id="toggleReviewBtn">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 2.5h8a1 1 0 011 1v10.5l-5-3-5 3V3.5a1 1 0 011-1z"/>
          </svg>
          <span>${isMarked ? 'Marcado para repasar' : 'Marcar para repasar'}</span>
        </button>
      </div>

      <div class="section-block">
        <div class="section-label"><span>Extracto con conceptos iluminados</span></div>
        <article class="quote-card">
          <p class="quote-text">${highlightExcerpt(file.text, [], conceptTerms)}</p>
        </article>
        ${file.connectors.length ? `
          <div class="contrast-note">
            <span>Conector de contraste detectado: <strong>«${escapeHtml(file.connectors.join('», «'))}»</strong>.</span>
          </div>
        ` : ''}
      </div>

      <div class="section-block">
        <div class="section-label"><span>Conceptos descubiertos (${fileConcepts.length})</span></div>
        <div class="concept-chip-grid">
          ${fileConcepts.map((c) => `
            <button type="button" class="concept-chip" data-jump-id="${escapeHtml(c.id)}">
              <i class="chip-dot" aria-hidden="true"></i>
              <span>${escapeHtml(c.label)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="section-block">
        <div class="section-label"><span>Vecinos conectados (${neighbors.length})</span></div>
        <div class="neighbor-list">
          ${neighbors.map((n) => `
            <button type="button" class="neighbor-item" data-jump-id="${escapeHtml(n.id)}">
              <div class="neighbor-main">
                <span class="neighbor-name">${escapeHtml(n.name)}</span>
                <span class="neighbor-reason">${escapeHtml(n.reason)}</span>
              </div>
              <div class="neighbor-right">
                <span class="score-mono">${escapeHtml(n.badge)}</span>
                <span class="jump-label">Saltar a →</span>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('toggleReviewBtn').addEventListener('click', () => {
      if (state.reviewedIds.has(file.id)) {
        state.reviewedIds.delete(file.id);
        showToast('Quitado de repaso');
      } else {
        state.reviewedIds.add(file.id);
        showToast('Marcado para repasar');
      }
      saveSet(STORAGE_REVIEW, state.reviewedIds);
      renderVault();
      renderInspector();
    });

    bindJumpButtons(body);
  }

  function bindJumpButtons(container) {
    container.querySelectorAll('[data-jump-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-jump-id');
        // Si saltamos manualmente a un nodo, quitamos el filtro de búsqueda en el inspector
        if (state.searchResult) {
          state.searchResult = null;
          state.query = '';
          document.getElementById('intentInput').value = '';
          document.getElementById('clearSearchBtn').classList.add('is-hidden');
          renderSearchBanner();
          document.querySelectorAll('.quick-chip').forEach((c) => c.classList.remove('is-active'));
        }
        selectNode(id, true);
      });
    });
  }

  function selectNode(nodeId, pulseNode = false) {
    const n = nodePool.get(nodeId);
    if (!n) return;
    state.selectedNodeId = nodeId;
    state.inspectorTab = 'reader';
    updateInspectorTabs();
    if (pulseNode) {
      const col = n.kind === 'concept' ? '#A855F7' : n.format === 'pdf' ? '#22D3EE' : '#F59E0B';
      spawnShockwave(n.x, n.y, col, 145);
      // Enfocar suavemente solo si está muy lejos del centro visible
      cam.targetX = n.x * 0.48;
      cam.targetY = n.y * 0.48;
    }
    renderVault();
    renderInspector();
  }

  /* =================================================================
   * 8. Editor de Notas en Vivo (hilos punteados en tiempo real)
   * ================================================================= */
  function analyzeDraftText(rawText) {
    state.draftText = rawText;
    const trimmed = rawText.trim();
    const banner = document.getElementById('draftBanner');
    const bannerText = document.getElementById('draftBannerText');
    const countPill = document.getElementById('liveMatchCount');
    const matchesBox = document.getElementById('liveMatchesContent');

    if (!trimmed || trimmed.length < 4) {
      draftNode.active = false;
      state.draftMatches = { conceptIds: [], fileScores: [] };
      banner.classList.add('is-hidden');
      countPill.textContent = '0';
      matchesBox.className = 'live-matches-empty';
      matchesBox.textContent = 'Empezá a escribir dos líneas para ver cómo el cerebro ilumina conexiones en vivo.';
      return;
    }

    const res = scoreTextAgainstCorpus(trimmed);
    state.draftMatches = { conceptIds: res.conceptIds, fileScores: res.fileScores };
    draftNode.active = true;

    const totalHits = res.conceptIds.length + res.fileScores.length;
    countPill.textContent = `${totalHits}`;
    countPill.className = `mono-pill ${totalHits > 0 ? 'is-amber' : ''}`;

    banner.classList.remove('is-hidden');
    bannerText.textContent = totalHits > 0
      ? `Nota en vivo tejiendo ${res.conceptIds.length} conceptos y ${res.fileScores.length} archivos`
      : 'Escuchando tu nota en vivo...';

    if (totalHits === 0) {
      matchesBox.className = 'live-matches-empty';
      matchesBox.textContent = 'Todavía no coincide con conceptos del corpus. Mencioná hash, AVL, grafos, dijkstra, pesos negativos o memoización.';
      return;
    }

    const cChips = res.conceptIds
      .map((cid) => state.activeConcepts.find((c) => c.id === cid))
      .filter(Boolean)
      .map((c) => `<span class="concept-chip"><i class="chip-dot" aria-hidden="true"></i>${escapeHtml(c.label)}</span>`)
      .join('');

    const fRows = res.fileScores.slice(0, 3).map((hit) => {
      const s = state.sources.find((x) => x.id === hit.id);
      if (!s) return '';
      return `
        <div class="neighbor-item" style="cursor:default">
          <div class="neighbor-main">
            <span class="neighbor-name">${escapeHtml(s.title)}</span>
            <span class="neighbor-reason">${s.unit} · hilo punteado activo</span>
          </div>
          <span class="score-mono">${hit.pct}%</span>
        </div>
      `;
    }).join('');

    matchesBox.className = 'live-match-group';
    matchesBox.innerHTML = `
      ${cChips ? `<div class="concept-chip-grid">${cChips}</div>` : ''}
      ${fRows}
    `;
  }

  /* =================================================================
   * 9. Inyección de Teórica 4.pdf y creación de notas
   * ================================================================= */
  function addSourceToBrain(newSource, celebrateMsg) {
    const exists = state.sources.some((s) => s.id === newSource.id);
    if (exists) {
      selectNode(newSource.id, true);
      showToast('Ese archivo ya está conectado al cerebro');
      return;
    }

    const prevConceptIds = new Set(state.activeConcepts.map((c) => c.id));
    state.sources.push(newSource);
    state.customIds.add(newSource.id);
    state.newlyAddedIds.add(newSource.id);
    saveCustomSources();

    recomputeCorpus();

    const newNode = nodePool.get(newSource.id);
    if (newNode) {
      spawnShockwave(newNode.x, newNode.y, '#34D399', 290);
      setTimeout(() => spawnShockwave(newNode.x, newNode.y, '#22D3EE', 390), 120);
    }
    // Emitir ondas también desde los nuevos conceptos nacidos
    let spawnedConcepts = 0;
    for (const c of state.activeConcepts) {
      if (!prevConceptIds.has(c.id)) {
        spawnedConcepts++;
        const cn = nodePool.get(c.id);
        if (cn) spawnShockwave(cn.x, cn.y, '#A855F7', 165);
      }
    }

    state.selectedNodeId = newSource.id;
    state.searchResult = null;
    state.query = '';
    document.getElementById('intentInput').value = '';
    document.getElementById('clearSearchBtn').classList.add('is-hidden');
    state.inspectorTab = 'reader';
    updateInspectorTabs();
    renderSearchBanner();
    renderVault();
    renderInspector();

    const msg = celebrateMsg || `${newSource.title} conectada · +${spawnedConcepts} conceptos nuevos`;
    showToast(msg);
  }

  function injectTeorica4() {
    if (state.sources.some((s) => s.id === SAMPLE_TEORICA_4.id)) {
      selectNode(SAMPLE_TEORICA_4.id, true);
      showToast('Teórica 4.pdf ya está viva en el cerebro');
      return;
    }
    addSourceToBrain(
      { ...SAMPLE_TEORICA_4 },
      'Teórica 4.pdf inyectada · U4 activa + 3 conceptos nuevos'
    );
    if (window.innerWidth <= 768) setMobilePanel('brain');
  }

  function resetCorpusConfirmed() {
    state.sources = INITIAL_SOURCES.map((s) => ({ ...s }));
    state.customIds.clear();
    state.newlyAddedIds.clear();
    state.confirmingReset = false;
    state.selectedNodeId = 'c-colisiones';
    state.searchResult = null;
    state.query = '';
    document.getElementById('intentInput').value = '';
    document.getElementById('clearSearchBtn').classList.add('is-hidden');
    saveCustomSources();
    recomputeCorpus();
    fitBrainScale(true);
    renderSearchBanner();
    renderVault();
    renderInspector();
    showToast('Corpus restablecido a los 9 archivos iniciales');
  }

  /* =================================================================
   * 10. UI Helpers (Tabs, Modal, Toast, Drag&Drop)
   * ================================================================= */
  function updateInspectorTabs() {
    document.querySelectorAll('.inspector-tab').forEach((tab) => {
      const active = tab.getAttribute('data-inspector-tab') === state.inspectorTab;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.getElementById('readerTabBody').classList.toggle('is-hidden', state.inspectorTab !== 'reader');
    document.getElementById('writerTabBody').classList.toggle('is-hidden', state.inspectorTab !== 'writer');
    if (state.inspectorTab !== 'writer') {
      draftNode.active = false;
      document.getElementById('draftBanner').classList.add('is-hidden');
    } else if (state.draftText.trim().length >= 4) {
      analyzeDraftText(state.draftText);
    }
  }

  function setMobilePanel(panel) {
    state.mobilePanel = panel;
    document.getElementById('workspace').setAttribute('data-mobile-panel', panel);
    document.querySelectorAll('.mobile-tab').forEach((t) => {
      const active = t.getAttribute('data-mobile-panel') === panel;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    if (panel === 'brain') {
      setTimeout(() => resizeCanvas(), 20);
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('is-hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('is-hidden'), 3200);
  }

  function openUploadModal() {
    document.getElementById('uploadError').classList.add('is-hidden');
    document.getElementById('uploadModal').classList.remove('is-hidden');
    document.getElementById('modalSourceTitle').focus();
  }

  function closeUploadModal() {
    document.getElementById('uploadModal').classList.add('is-hidden');
  }

  function handleFileSelected(file, fromQuickDrop = false) {
    if (!file) return;
    const isPdf = /\.pdf$/i.test(file.name);
    if (isPdf) {
      openUploadModal();
      document.getElementById('modalSourceTitle').value = file.name;
      document.getElementById('modalFileNotice').textContent =
        'PDF binario detectado: como todo corre 100% en tu navegador sin servidor, pegá un fragmento o tocá «Cargar Teórica 4.pdf».';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '').trim();
      if (!text) {
        showToast('El archivo está vacío');
        return;
      }
      if (fromQuickDrop) {
        const unit = autoDetectUnit(text);
        addSourceToBrain({
          id: `doc-${Date.now()}`,
          title: file.name,
          shortTitle: shortLabelForTitle(file.name),
          unit,
          format: 'md',
          kind: 'Archivo local',
          date: 'Hoy',
          text
        });
      } else {
        document.getElementById('modalSourceTitle').value = file.name;
        document.getElementById('modalSourceText').value = text.slice(0, 1200);
      }
    };
    reader.readAsText(file);
  }

  /* =================================================================
   * 11. Arranque y Listeners
   * ================================================================= */
  function bindUIEvents() {
    // Search
    document.getElementById('searchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      executeSearch(document.getElementById('intentInput').value, state.searchMode, true);
      if (window.innerWidth <= 768) setMobilePanel('brain');
    });

    document.getElementById('clearSearchBtn').addEventListener('click', () => {
      executeSearch('', state.searchMode, false);
      document.getElementById('intentInput').focus();
    });

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-mode');
        const q = document.getElementById('intentInput').value;
        state.searchMode = mode;
        document.querySelectorAll('.mode-btn').forEach((b) => {
          const active = b.getAttribute('data-mode') === mode;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        if (q.trim()) executeSearch(q, mode, mode === 'intent');
      });
    });

    // Quick chips
    document.querySelectorAll('.quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const q = chip.getAttribute('data-query');
        executeSearch(q, 'intent', true);
        if (window.innerWidth <= 768) setMobilePanel('brain');
      });
    });

    // Canvas filter pills
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });

    // Center brain
    document.getElementById('centerBrainBtn').addEventListener('click', () => fitBrainScale(true));
    document.getElementById('brandResetBtn').addEventListener('click', () => fitBrainScale(true));

    // Inject Teórica 4.pdf
    document.getElementById('injectSampleBtn').addEventListener('click', injectTeorica4);

    // Reset corpus (inline confirm)
    document.getElementById('resetCorpusBtn').addEventListener('click', () => {
      state.confirmingReset = !state.confirmingReset;
      renderVault();
    });

    // Dropzone izquierdo
    const dz = document.getElementById('vaultDropzone');
    const quickFile = document.getElementById('quickFileInput');
    dz.addEventListener('click', () => quickFile.click());
    dz.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        quickFile.click();
      }
    });
    quickFile.addEventListener('change', () => {
      if (quickFile.files[0]) handleFileSelected(quickFile.files[0], true);
      quickFile.value = '';
    });
    ['dragenter', 'dragover'].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        dz.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        dz.classList.remove('is-dragover');
      });
    });
    dz.addEventListener('drop', (e) => {
      if (e.dataTransfer?.files?.length) handleFileSelected(e.dataTransfer.files[0], true);
    });

    // Inspector tabs
    document.querySelectorAll('.inspector-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.inspectorTab = tab.getAttribute('data-inspector-tab');
        updateInspectorTabs();
        if (state.inspectorTab === 'reader') renderInspector();
      });
    });

    // Mobile tabs
    document.querySelectorAll('.mobile-tab').forEach((tab) => {
      tab.addEventListener('click', () => setMobilePanel(tab.getAttribute('data-mobile-panel')));
    });

    // Live note editor
    const liveTitle = document.getElementById('liveNoteTitle');
    const liveText = document.getElementById('liveNoteText');
    const liveUnit = document.getElementById('liveNoteUnit');

    liveTitle.addEventListener('input', () => { state.draftTitle = liveTitle.value; });
    liveText.addEventListener('input', () => analyzeDraftText(liveText.value));
    liveUnit.addEventListener('change', () => { state.draftUnit = liveUnit.value; });

    document.getElementById('fillLiveExampleBtn').addEventListener('click', () => {
      liveTitle.value = 'dijkstra-bellman-hash.md';
      state.draftTitle = liveTitle.value;
      liveText.value = LIVE_EXAMPLE_TEXT;
      analyzeDraftText(LIVE_EXAMPLE_TEXT);
      liveText.focus();
    });

    document.getElementById('clearDraftBtn').addEventListener('click', () => {
      liveText.value = '';
      analyzeDraftText('');
    });

    document.getElementById('liveNoteForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = liveText.value.trim();
      const title = (liveTitle.value.trim() || 'nota-en-vivo.md');
      if (text.length < 8) {
        showToast('Escribí al menos una frase para conectarla al cerebro');
        return;
      }
      const unit = liveUnit.value === 'auto' ? autoDetectUnit(text) : liveUnit.value;
      draftNode.active = false;
      document.getElementById('draftBanner').classList.add('is-hidden');

      addSourceToBrain(
        {
          id: `nota-${Date.now()}`,
          title,
          shortTitle: shortLabelForTitle(title),
          unit,
          format: /\.pdf$/i.test(title) ? 'pdf' : 'md',
          kind: 'Nota escrita en vivo',
          date: 'Hoy',
          text
        },
        `${title} fijada en el cerebro (${unit})`
      );

      liveText.value = '';
      state.draftText = '';
      analyzeDraftText('');
      liveTitle.value = 'apunte-en-vivo.md';
      state.draftTitle = liveTitle.value;
    });

    // Modal subir
    document.getElementById('openUploadBtn').addEventListener('click', openUploadModal);
    document.getElementById('closeUploadBtn').addEventListener('click', closeUploadModal);
    document.getElementById('cancelUploadBtn').addEventListener('click', closeUploadModal);
    document.getElementById('uploadModal').addEventListener('click', (e) => {
      if (e.target.id === 'uploadModal') closeUploadModal();
    });

    document.getElementById('modalFileInput').addEventListener('change', (e) => {
      if (e.target.files?.[0]) handleFileSelected(e.target.files[0], false);
    });

    document.getElementById('modalLoadTeoricaBtn').addEventListener('click', () => {
      closeUploadModal();
      injectTeorica4();
    });

    document.getElementById('uploadForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('modalSourceTitle').value.trim();
      const text = document.getElementById('modalSourceText').value.trim();
      const unitSel = document.getElementById('modalSourceUnit').value;
      const errBox = document.getElementById('uploadError');
      if (!title || text.length < 10) {
        errBox.textContent = 'Ingresá un nombre de archivo y al menos 10 caracteres de contenido.';
        errBox.classList.remove('is-hidden');
        return;
      }
      errBox.classList.add('is-hidden');
      closeUploadModal();
      const unit = unitSel === 'auto' ? autoDetectUnit(text) : unitSel;
      addSourceToBrain({
        id: `up-${Date.now()}`,
        title,
        shortTitle: shortLabelForTitle(title),
        unit,
        format: /\.pdf$/i.test(title) ? 'pdf' : 'md',
        kind: /\.pdf$/i.test(title) ? 'PDF indexado' : 'Apunte subido',
        date: 'Hoy',
        text
      });
      e.target.reset();
    });

    // Atajos globales: ⌘K / Ctrl+K y Escape
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const input = document.getElementById('intentInput');
        input.focus();
        input.select();
      } else if (e.key === 'Escape') {
        if (!document.getElementById('uploadModal').classList.contains('is-hidden')) {
          closeUploadModal();
        } else if (state.query) {
          executeSearch('', state.searchMode, false);
        }
      }
    });

    window.addEventListener('resize', () => resizeCanvas());
  }

  function init() {
    seedStars();
    const persisted = loadCustomSources();
    state.sources = INITIAL_SOURCES.map((s) => ({ ...s }));
    for (const ps of persisted) {
      if (ps && ps.id && ps.text && !state.sources.some((s) => s.id === ps.id)) {
        state.sources.push(ps);
        state.customIds.add(ps.id);
        state.newlyAddedIds.add(ps.id);
      }
    }

    recomputeCorpus();
    // Pre-estabilizar la física antes del primer frame para apertura sin solapamientos
    for (let k = 0; k < 140; k++) stepPhysics();
    bindUIEvents();
    bindCanvasEvents();
    resizeCanvas();
    renderVault();
    renderInspector();

    // Pulso místico inicial suave para dar la bienvenida al segundo 0
    setTimeout(() => spawnShockwave(0, 0, '#A855F7', 350), 220);
    setTimeout(() => spawnShockwave(-275, 38, '#22D3EE', 195), 460);

    requestAnimationFrame(renderFrame);

    // Chequeo inicial de integridad
    console.assert(graphNodes.length >= 22, `El cerebro debe mostrar 22+ nodos vivos (actual: ${graphNodes.length})`);
  }

  init();
})();
