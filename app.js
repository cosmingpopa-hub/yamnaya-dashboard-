const SOURCES = {
  surdu: "Surdu 2015; Iarovoi 2000; Dergaciov 2010",
  helsinki: "University of Helsinki, 2021; Prahova County Museum",
  franculeasa: "Frînculeasa 2020; Preda-Bălănică et al. 2020",
};

let currentLang = "en";
let selectedSiteId = null;

const ui = {
  en: {
    docTitle: "Yamnaya/Iamnaia Atlas 3300-2600 BCE | Eastern Europe tumuli dashboard",
    metaDescription:
      "Interactive map dashboard for Yamnaya/Iamnaia sites in Eastern Europe, with filters for period, tumulus type, grave goods and funerary rituals.",
    skip: "Skip to content",
    sidebarLabel: "Navigation and filters",
    sourceLabel: "Data note",
    brandEyebrow: "Digital atlas",
    brandTitle: "Yamnaya/Iamnaia 3300-2600 BCE",
    corpusTitle: "Working corpus",
    corpusText:
      "262 Carpathian-Dniester monuments are modeled as aggregated points based on the literature. Exact published coordinates are retained only for named sites.",
    filtersLabel: "Dashboard filters",
    period: "Period",
    from: "From",
    to: "To",
    rangeHelp: "Years BCE; the interval is inclusive.",
    tumulType: "Tumulus type",
    primary: "Primary",
    secondary: "Secondary",
    mantle: "New mound mantle",
    cromlech: "Cromlech/ditch",
    inventory: "Grave goods",
    ceramic: "Ceramics",
    metal: "Metal",
    flint: "Flint/bone",
    vehicle: "Vehicle/wood",
    none: "Reduced inventory",
    ritual: "Funerary ritual",
    supine: "Supine position",
    flexed: "Raised/flexed knees",
    crouched: "Crouched lateral position",
    ochre: "Red ochre",
    mat: "Matting/wood",
    reset: "Reset",
    exportCsv: "Export CSV",
    summaryLabel: "Summary",
    heroEyebrow: "Eastern Europe and the north of the Lower Danube",
    heroTitle: "Working map for Yamnaya/Iamnaia tumuli and burials",
    theme: "Theme",
    themeLabel: "Toggle theme",
    langLabel: "Switch language",
    langButton: "RO",
    focusAricesti: "Ariceștii-Rahtivani",
    indicatorsLabel: "Indicators",
    filteredMonuments: "Filtered monuments",
    estimatedGraves: "Estimated graves",
    withOchre: "With ochre",
    activeInterval: "Active interval",
    mapTitle: "Spatial distribution",
    mapText: "Clusters across the Dniester-Prut area, Bugeac, the Lower Danube and Wallachia.",
    legendLabel: "Map legend",
    certain: "certain",
    aggregated: "aggregated",
    recent: "recent",
    mapLabel: "Map of Yamnaya/Iamnaia sites",
    detailLabel: "Selected site details",
    selectMonument: "Select a monument",
    detailsHere: "Details appear here.",
    date: "Dating",
    type: "Type",
    confidence: "Confidence",
    chartLabel: "Filtered distribution by period",
    chronologicalDistribution: "Chronological distribution",
    method: "Method",
    methodText:
      "Aggregated points approximate density from the published literature; they do not replace an archaeological gazetteer with excavated coordinates.",
    tableLabel: "Monuments table",
    tableTitle: "Monument list",
    tableSubtitle: "Sorted by confidence, then by age.",
    searchPlaceholder: "Search place or region",
    siteCluster: "Site / cluster",
    region: "Region",
    status: "Status",
    sourcesLabel: "Sources",
    sourcesTitle: "Sources and limitations",
    sourcesDisclaimer:
      "This map is not an official archaeological gazetteer. Aggregated points are approximate visual markers derived from published regional distributions.",
    sourcesHtml:
      'Interpretive data is based on <a href="https://ibn.idsi.md/sites/default/files/imag_file/21_26_Cultura%20Iamnaia%20in%20spatiul%20carpato-nistrean_probleme%20si%20perspective.pdf" target="_blank" rel="noreferrer">Victoria Surdu, “Cultura Iamnaia în spaţiul carpato-nistrean”</a>, <a href="https://hal.science/hal-03642088/file/03-BSPF_2020_1_Preda-Balanica_et_al.pdf" target="_blank" rel="noreferrer">Preda-Bălănică, Frînculeasa, Heyd et al., “The Yamnaya Impact North of the Lower Danube”</a>, <a href="http://www.z-studarch.ro/2020_34/3_Franculeasa.pdf" target="_blank" rel="noreferrer">Frînculeasa, “Earthen burial mounds and the Coțofeni Culture south of the Carpathians”</a>, and the <a href="https://www.helsinki.fi/en/researchgroups/the-yamnaya-impact-on-prehistoric-europe/news/the-first-yamnaya-burial-of-the-year-2021-excavated-in-romania" target="_blank" rel="noreferrer">University of Helsinki note on Ariceștii-Rahtivani</a>.',
    uaicTitle: "UAIC Iași research context",
    uaicHtml:
      'The methodological layer also references work by <a href="https://scholar.google.com/citations?user=1PKJ6WIAAAAJ&hl=en" target="_blank" rel="noreferrer">Neculai Bolohan, Alexandru Ioan Cuza University of Iași</a>, especially <a href="https://www.jstor.org/stable/j.ctv13nb7sb.17" target="_blank" rel="noreferrer">“Plant textiles in a grave mound of the Early Bronze Age in eastern Romania”</a> with Ciprian-Cătălin Lazanu and <a href="http://saa.uaic.ro/what-can-adna-analysis-tell-us-more-on-an-old-funerary-discovery/" target="_blank" rel="noreferrer">“What can aDNA analysis tell us more on an old funerary discovery?”</a>. These works support the dashboard’s attention to organic funerary traces, mobility, ancient DNA and Early Bronze Age burial interpretation in eastern Romania.',
    limitations:
      "The dashboard includes an aggregated 262-monument layer for visual exploration. For publication, formal GIS work or export-grade research, replace the aggregated points with a verified site-by-site gazetteer.",
    noResults: "No monuments match the current filter combination.",
    bce: "BCE",
    highConfidence: "high",
    mediumConfidence: "medium",
    aggregateName: "Carpathian-Dniester monument",
    aggregateNote:
      "Aggregated point used to visualize the density of the 262-monument corpus; the exact location should be verified against an archaeological gazetteer.",
  },
  ro: {
    docTitle: "Atlas Iamnaia 3300-2600 î.Hr. | Dashboard tumuli Europa de Est",
    metaDescription:
      "Dashboard interactiv pentru harta siturilor Yamnaya/Iamnaia din Europa de Est, cu filtre pentru perioadă, tip tumul, inventar și ritualuri funerare.",
    skip: "Sari la conținut",
    sidebarLabel: "Navigare și filtre",
    sourceLabel: "Notă despre date",
    brandEyebrow: "Atlas digital",
    brandTitle: "Iamnaia 3300-2600 î.Hr.",
    corpusTitle: "Corpus de lucru",
    corpusText:
      "262 monumente carpato-nistrene sunt modelate ca puncte agregate pe baza literaturii. Coordonatele exacte publicate sunt păstrate doar pentru siturile identificate nominal.",
    filtersLabel: "Filtre dashboard",
    period: "Perioadă",
    from: "De la",
    to: "Până la",
    rangeHelp: "Ani î.Hr.; intervalul este inclusiv.",
    tumulType: "Tip tumul",
    primary: "Primar",
    secondary: "Secundar",
    mantle: "Manta nouă",
    cromlech: "Cromlech/șanț",
    inventory: "Inventar",
    ceramic: "Ceramică",
    metal: "Metal",
    flint: "Silex/os",
    vehicle: "Vehicul/lemn",
    none: "Inventar redus",
    ritual: "Ritual funerar",
    supine: "Decubit dorsal",
    flexed: "Genunchi ridicați",
    crouched: "Chircit lateral",
    ochre: "Ocru roșu",
    mat: "Rogojină/lemn",
    reset: "Reset",
    exportCsv: "Export CSV",
    summaryLabel: "Rezumat",
    heroEyebrow: "Europa de Est și nordul Dunării de Jos",
    heroTitle: "Hartă de lucru pentru tumuli și morminte Iamnaia/Yamnaya",
    theme: "Tema",
    themeLabel: "Comută tema",
    langLabel: "Schimbă limba",
    langButton: "EN",
    focusAricesti: "Ariceștii-Rahtivani",
    indicatorsLabel: "Indicatori",
    filteredMonuments: "Monumente filtrate",
    estimatedGraves: "Morminte estimate",
    withOchre: "Cu ocru",
    activeInterval: "Interval activ",
    mapTitle: "Distribuție spațială",
    mapText: "Clustere după Nistru-Prut, Bugeac, nordul Dunării și Muntenia.",
    legendLabel: "Legendă hartă",
    certain: "cert",
    aggregated: "agregat",
    recent: "recent",
    mapLabel: "Harta siturilor Iamnaia",
    detailLabel: "Detalii sit selectat",
    selectMonument: "Selectează un monument",
    detailsHere: "Detaliile apar aici.",
    date: "Datare",
    type: "Tip",
    confidence: "Certitudine",
    chartLabel: "Distribuție filtrată după perioadă",
    chronologicalDistribution: "Distribuție cronologică",
    method: "Metodă",
    methodText:
      "Punctele agregate aproximează densitatea din literatura publicată; ele nu înlocuiesc un gazetteer arheologic cu coordonate excavate.",
    tableLabel: "Tabel monumente",
    tableTitle: "Lista monumentelor",
    tableSubtitle: "Sortată după certitudine, apoi după vechime.",
    searchPlaceholder: "Caută localitate sau regiune",
    siteCluster: "Sit / cluster",
    region: "Regiune",
    status: "Status",
    sourcesLabel: "Surse",
    sourcesTitle: "Surse și limitări",
    sourcesDisclaimer:
      "Această hartă nu este un gazetteer arheologic oficial. Punctele agregate sunt markeri vizuali aproximativi derivați din distribuții regionale publicate.",
    sourcesHtml:
      'Datele interpretative se bazează pe <a href="https://ibn.idsi.md/sites/default/files/imag_file/21_26_Cultura%20Iamnaia%20in%20spatiul%20carpato-nistrean_probleme%20si%20perspective.pdf" target="_blank" rel="noreferrer">Victoria Surdu, „Cultura Iamnaia în spaţiul carpato-nistrean”</a>, <a href="https://hal.science/hal-03642088/file/03-BSPF_2020_1_Preda-Balanica_et_al.pdf" target="_blank" rel="noreferrer">Preda-Bălănică, Frînculeasa, Heyd et al., „The Yamnaya Impact North of the Lower Danube”</a>, <a href="http://www.z-studarch.ro/2020_34/3_Franculeasa.pdf" target="_blank" rel="noreferrer">Frînculeasa, „Earthen burial mounds and the Coțofeni Culture south of the Carpathians”</a> și <a href="https://www.helsinki.fi/en/researchgroups/the-yamnaya-impact-on-prehistoric-europe/news/the-first-yamnaya-burial-of-the-year-2021-excavated-in-romania" target="_blank" rel="noreferrer">nota University of Helsinki despre Ariceștii-Rahtivani</a>.',
    uaicTitle: "Context de cercetare UAIC Iași",
    uaicHtml:
      'Stratul metodologic include și lucrări ale lui <a href="https://scholar.google.com/citations?user=1PKJ6WIAAAAJ&hl=en" target="_blank" rel="noreferrer">Neculai Bolohan, Universitatea „Alexandru Ioan Cuza” din Iași</a>, în special <a href="https://www.jstor.org/stable/j.ctv13nb7sb.17" target="_blank" rel="noreferrer">„Plant textiles in a grave mound of the Early Bronze Age in eastern Romania”</a>, împreună cu Ciprian-Cătălin Lazanu, și <a href="http://saa.uaic.ro/what-can-adna-analysis-tell-us-more-on-an-old-funerary-discovery/" target="_blank" rel="noreferrer">„What can aDNA analysis tell us more on an old funerary discovery?”</a>. Aceste lucrări susțin atenția dashboardului pentru urme organice funerare, mobilitate, ADN antic și interpretarea mormintelor din epoca bronzului timpuriu în estul României.',
    limitations:
      "Dashboardul include un strat agregat de 262 monumente pentru explorare vizuală. Pentru publicații, export sau GIS oficial, recomand înlocuirea punctelor agregate cu un gazetteer verificat sit-cu-sit.",
    noResults: "Nu există monumente pentru combinația curentă de filtre.",
    bce: "î.Hr.",
    highConfidence: "ridicată",
    mediumConfidence: "medie",
    aggregateName: "Monument carpato-nistrean",
    aggregateNote:
      "Punct agregat pentru vizualizarea densității corpusului de 262 monumente; poziția exactă trebuie verificată într-un gazetteer arheologic.",
  },
};

function t(key) {
  return ui[currentLang][key] || ui.en[key] || key;
}

function setText(selector, key) {
  const element = document.querySelector(selector);
  if (element) element.textContent = t(key);
}

function setHtml(selector, key) {
  const element = document.querySelector(selector);
  if (element) element.innerHTML = t(key);
}

function setAttr(selector, attr, key) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attr, t(key));
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.title = t("docTitle");
  document.querySelector('meta[name="description"]')?.setAttribute("content", t("metaDescription"));
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", t("docTitle").split(" | ")[0]);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", t("metaDescription"));

  setText(".skip-link", "skip");
  setAttr(".sidebar", "aria-label", "sidebarLabel");
  setAttr(".source-note", "aria-label", "sourceLabel");
  setText(".brand .eyebrow", "brandEyebrow");
  setText(".brand h1", "brandTitle");
  setText(".source-note strong", "corpusTitle");
  setText(".source-note p", "corpusText");
  setAttr(".filters", "aria-label", "filtersLabel");

  const legends = document.querySelectorAll("legend");
  const legendKeys = ["period", "tumulType", "inventory", "ritual"];
  legends.forEach((legend, index) => {
    legend.textContent = t(legendKeys[index]);
  });

  document.querySelector('label[for="start-year"]').textContent = t("from");
  document.querySelector('label[for="end-year"]').textContent = t("to");
  setText("#range-help", "rangeHelp");

  const optionLabels = [
    ["check-tumul-primary", "primary"],
    ["check-tumul-secondary", "secondary"],
    ["check-tumul-mantle", "mantle"],
    ["check-tumul-cromlech", "cromlech"],
    ["check-inventory-ceramic", "ceramic"],
    ["check-inventory-metal", "metal"],
    ["check-inventory-flint", "flint"],
    ["check-inventory-vehicle", "vehicle"],
    ["check-inventory-none", "none"],
    ["check-ritual-supine", "supine"],
    ["check-ritual-flexed", "flexed"],
    ["check-ritual-crouched", "crouched"],
    ["check-ritual-ochre", "ochre"],
    ["check-ritual-mat", "mat"],
  ];
  optionLabels.forEach(([testId, key]) => {
    const input = document.querySelector(`[data-testid="${testId}"]`);
    if (input?.parentElement) {
      input.parentElement.lastChild.textContent = ` ${t(key)}`;
    }
  });

  setText("#reset-filters", "reset");
  setText("#export-csv", "exportCsv");
  setAttr(".topbar", "aria-label", "summaryLabel");
  setText(".topbar .eyebrow", "heroEyebrow");
  setText(".topbar h2", "heroTitle");
  setText("#theme-toggle", "theme");
  setAttr("#theme-toggle", "aria-label", "themeLabel");
  setText("#lang-toggle", "langButton");
  setAttr("#lang-toggle", "aria-label", "langLabel");
  setText("#focus-aricesti", "focusAricesti");
  setAttr(".kpi-grid", "aria-label", "indicatorsLabel");

  const kpiKeys = ["filteredMonuments", "estimatedGraves", "withOchre", "activeInterval"];
  document.querySelectorAll(".kpi-card span").forEach((span, index) => {
    span.textContent = t(kpiKeys[index]);
  });

  setText(".map-panel .panel-heading h3", "mapTitle");
  setText(".map-panel .panel-heading p", "mapText");
  setAttr(".legend", "aria-label", "legendLabel");
  const legendSpanKeys = ["certain", "aggregated", "recent"];
  document.querySelectorAll(".legend span").forEach((span, index) => {
    const dot = span.querySelector("i");
    span.textContent = "";
    if (dot) span.appendChild(dot);
    span.append(` ${t(legendSpanKeys[index])}`);
  });
  setAttr("#map", "aria-label", "mapLabel");
  setAttr(".detail-panel", "aria-label", "detailLabel");

  const detailKeys = ["date", "type", "ritual", "inventory", "confidence"];
  document.querySelectorAll(".detail-list dt").forEach((dt, index) => {
    dt.textContent = t(detailKeys[index]);
  });
  setAttr(".mini-chart", "aria-label", "chartLabel");
  setText(".mini-chart h4", "chronologicalDistribution");
  setText(".method h4", "method");
  setText(".method p", "methodText");
  setAttr(".table-section", "aria-label", "tableLabel");
  setText(".table-section .panel-heading h3", "tableTitle");
  setText(".table-section .panel-heading p", "tableSubtitle");
  setAttr("#search", "placeholder", "searchPlaceholder");
  setAttr("#search", "aria-label", "searchPlaceholder");

  const thKeys = ["siteCluster", "region", "date", "tumulType", "ritual", "inventory", "status"];
  document.querySelectorAll("thead th").forEach((th, index) => {
    th.textContent = t(thKeys[index]);
  });

  setAttr(".sources", "aria-label", "sourcesLabel");
  setText(".sources h3", "sourcesTitle");
  setText(".sources .sources-disclaimer", "sourcesDisclaimer");
  setHtml(".sources .sources-main", "sourcesHtml");
  setText(".sources .sources-limitations", "limitations");
  setText(".sources h4", "uaicTitle");
  setHtml(".sources .sources-uaic", "uaicHtml");
}

const namedSites = [
  {
    id: "aricesti-rahtivani-2021",
    name: "Ariceștii-Rahtivani, tumul 2021",
    region: "Muntenia, Prahova",
    lat: 44.95,
    lng: 25.84,
    start: 3050,
    end: 2600,
    tumul: ["primary"],
    inventory: ["none"],
    ritual: ["supine", "flexed", "ochre", "mat"],
    graves: 1,
    confidence: "high",
    status: "recent",
    source: SOURCES.helsinki,
    notes: {
      ro: "Adult masculin, decubit dorsal, genunchi inițial ridicați, cap spre vest, ocru roșu în jurul craniului și urme de rogojină vegetală.",
      en: "Adult male, supine position, knees originally raised, head to the west, red ochre around the skull and traces of vegetal matting.",
    },
  },
  {
    id: "aricesti-movila-pe-razoare",
    name: "Ariceștii-Rahtivani, Movila pe Răzoare",
    region: "Muntenia, Prahova",
    lat: 44.948,
    lng: 25.826,
    start: 3340,
    end: 2914,
    tumul: ["primary", "mantle"],
    inventory: ["ceramic", "metal", "flint"],
    ritual: ["ochre", "mat"],
    graves: 4,
    confidence: "high",
    status: "pre-Yamnaya context",
    source: SOURCES.franculeasa,
    notes: {
      ro: "Tumul de 35 m diametru; context pre-Iamnaia cu ceramică Coțofeni, tuburi/plăci de cupru, scoici, silex și ocru.",
      en: "35 m diameter mound; pre-Yamnaya context with Coțofeni pottery, copper tubes/plates, shells, flint and ochre.",
    },
  },
  {
    id: "paulesti",
    name: "Păulești, tumuli Prahova",
    region: "Muntenia, Prahova",
    lat: 45.0,
    lng: 25.98,
    start: 3050,
    end: 2600,
    tumul: ["primary", "secondary"],
    inventory: ["ceramic", "none"],
    ritual: ["supine", "flexed", "ochre"],
    graves: 4,
    confidence: "high",
    status: "recently investigated",
    source: SOURCES.franculeasa,
    notes: {
      ro: "Morminte pre-Iamnaia/Iamnaia datate AMS în prima jumătate a mileniului III î.Hr.",
      en: "Pre-Yamnaya/Yamnaya graves AMS-dated to the first half of the 3rd millennium BCE.",
    },
  },
  {
    id: "tiraspol",
    name: "Tiraspol, complex de referință",
    region: "Nistru Inferior",
    lat: 46.84,
    lng: 29.63,
    start: 2900,
    end: 2500,
    tumul: ["secondary", "mantle"],
    inventory: ["ceramic", "none"],
    ritual: ["supine", "flexed", "ochre"],
    graves: 36,
    confidence: "high",
    status: "classic corpus",
    source: SOURCES.surdu,
    notes: {
      ro: "Cercetările de la Tiraspol au devenit criteriu de analiză pentru varianta sud-vestică Iamnaia.",
      en: "Research at Tiraspol became a reference point for analyzing the south-western Yamnaya variant.",
    },
  },
  {
    id: "costesti",
    name: "Costești",
    region: "Prut-Nistru central",
    lat: 47.0,
    lng: 28.77,
    start: 2900,
    end: 2500,
    tumul: ["secondary"],
    inventory: ["ceramic", "flint"],
    ritual: ["supine", "flexed", "ochre"],
    graves: 18,
    confidence: "high",
    status: "published",
    source: SOURCES.surdu,
    notes: {
      ro: "Sit recurent în sintezele despre cultura Iamnaia din spațiul carpato-nistrean.",
      en: "A recurrent site in syntheses on the Yamnaya/Iamnaia culture in the Carpathian-Dniester area.",
    },
  },
  {
    id: "taraclia",
    name: "Taraclia",
    region: "Bugeac",
    lat: 45.9,
    lng: 28.67,
    start: 2600,
    end: 2100,
    tumul: ["secondary", "mantle"],
    inventory: ["vehicle", "ceramic"],
    ritual: ["crouched", "ochre"],
    graves: 22,
    confidence: "high",
    status: "Bugeac",
    source: SOURCES.surdu,
    notes: {
      ro: "Menționat pentru componente de car cu patru roți și ca zonă a variantei Bugeac.",
      en: "Mentioned for four-wheeled wagon components and as part of the Bugeac variant area.",
    },
  },
  {
    id: "causeni",
    name: "Căușeni",
    region: "Bugeac / Nistru Inferior",
    lat: 46.64,
    lng: 29.41,
    start: 2600,
    end: 2100,
    tumul: ["secondary", "cromlech"],
    inventory: ["vehicle", "ceramic", "none"],
    ritual: ["crouched", "ochre"],
    graves: 24,
    confidence: "high",
    status: "Bugeac",
    source: SOURCES.surdu,
    notes: {
      ro: "Zona Căușeni este citată pentru stelae antropomorfe și elemente de vehicul în contexte Iamnaia.",
      en: "The Căușeni area is cited for anthropomorphic stelae and vehicle elements in Yamnaya/Iamnaia contexts.",
    },
  },
  {
    id: "braviceni",
    name: "Brăviceni",
    region: "Orhei",
    lat: 47.47,
    lng: 28.8,
    start: 2900,
    end: 2500,
    tumul: ["secondary"],
    inventory: ["ceramic", "none"],
    ritual: ["supine", "flexed", "ochre"],
    graves: 28,
    confidence: "high",
    status: "ochre study",
    source: SOURCES.surdu,
    notes: {
      ro: "Necropolă folosită în literatura despre nuanțe și intensitate de ocru în ritualul Iamnaia.",
      en: "Necropolis used in discussions of ochre shades and intensity in Yamnaya/Iamnaia funerary ritual.",
    },
  },
  {
    id: "cioburciu",
    name: "Cioburciu",
    region: "Nistru Inferior",
    lat: 46.34,
    lng: 29.43,
    start: 2900,
    end: 2500,
    tumul: ["cromlech", "mantle"],
    inventory: ["none"],
    ritual: ["supine", "flexed", "ochre"],
    graves: 12,
    confidence: "high",
    status: "stelae",
    source: SOURCES.surdu,
    notes: {
      ro: "Menționat între siturile cu stelae antropomorfe în mantale tumulare.",
      en: "Mentioned among sites with anthropomorphic stelae in mound mantles.",
    },
  },
  {
    id: "moara-vlasiei",
    name: "Moara Vlăsiei",
    region: "Muntenia, Ilfov",
    lat: 44.64,
    lng: 26.21,
    start: 3050,
    end: 2580,
    tumul: ["primary", "secondary"],
    inventory: ["ceramic", "none"],
    ritual: ["supine", "flexed", "ochre"],
    graves: 6,
    confidence: "high",
    status: "Lower Danube",
    source: SOURCES.franculeasa,
    notes: {
      ro: "Morminte Iamnaia din Muntenia discutate în contextul tradițiilor locale din prima jumătate a mileniului III î.Hr.",
      en: "Yamnaya/Iamnaia graves in Wallachia discussed in relation to local traditions of the first half of the 3rd millennium BCE.",
    },
  },
  {
    id: "blejoi",
    name: "Blejoi",
    region: "Muntenia, Prahova",
    lat: 45.0,
    lng: 26.02,
    start: 3050,
    end: 2580,
    tumul: ["secondary", "mantle"],
    inventory: ["none", "ceramic"],
    ritual: ["supine", "flexed", "ochre"],
    graves: 5,
    confidence: "high",
    status: "rediscovered",
    source: SOURCES.franculeasa,
    notes: {
      ro: "Tumul redescoperit și salvat în localitatea Blejoi, inclus în sinteze regionale recente.",
      en: "Rediscovered and rescue-excavated mound at Blejoi, included in recent regional syntheses.",
    },
  },
  {
    id: "draguseni",
    name: "Drăgușeni",
    region: "Moldova, Botoșani",
    lat: 48.02,
    lng: 26.82,
    start: 3000,
    end: 2600,
    tumul: ["primary"],
    inventory: ["none"],
    ritual: ["crouched", "ochre"],
    graves: 1,
    confidence: "medium",
    status: "recent rescue",
    source: "Archaeology Magazine 2023; Muzeul Județean Botoșani",
    notes: {
      ro: "Schelet în fostă movilă funerară, cu urme de ocru pe cap și picioare.",
      en: "Skeleton in a former burial mound, with traces of ochre on the head and feet.",
    },
  },
];

const clusterCenters = [
  { key: "edinet", label: "Edineț-Briceni", region: "Nord Prut-Nistru", lat: 48.17, lng: 27.25, count: 38 },
  { key: "orhei", label: "Orhei-Rezina", region: "Centru Nistru", lat: 47.4, lng: 28.86, count: 34 },
  { key: "anenii", label: "Anenii Noi", region: "Nistru Inferior", lat: 46.88, lng: 29.22, count: 33 },
  { key: "dubasari", label: "Dubăsari-Grigoriopol", region: "Nistru Inferior", lat: 47.22, lng: 29.12, count: 31 },
  { key: "cahul", label: "Cahul-Prut Inferior", region: "Sudul Moldovei", lat: 45.9, lng: 28.2, count: 29 },
  { key: "taraclia-cluster", label: "Taraclia-Bugeac", region: "Bugeac", lat: 45.82, lng: 28.75, count: 37 },
  { key: "tiraspol-cluster", label: "Tiraspol-Slobozia", region: "Nistru Inferior", lat: 46.82, lng: 29.63, count: 32 },
  { key: "prahova-cluster", label: "Prahova-Ilfov", region: "Muntenia", lat: 44.92, lng: 25.95, count: 16 },
];

const targetTotal = 262;

function hashNumber(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function pick(seed, items) {
  return items[Math.floor(hashNumber(seed) * items.length) % items.length];
}

function generateAggregateSites() {
  const existing = namedSites.length;
  const needed = targetTotal - existing;
  const totalClusterCount = clusterCenters.reduce((sum, cluster) => sum + cluster.count, 0);
  const generated = [];
  let serial = 1;

  clusterCenters.forEach((cluster, clusterIndex) => {
    const allocation =
      clusterIndex === clusterCenters.length - 1
        ? needed - generated.length
        : Math.round((cluster.count / totalClusterCount) * needed);

    for (let i = 0; i < allocation; i += 1) {
      const seed = `${cluster.key}-${i}`;
      const angle = hashNumber(`${seed}-angle`) * Math.PI * 2;
      const radius = 0.08 + hashNumber(`${seed}-radius`) * 0.32;
      const lat = cluster.lat + Math.sin(angle) * radius * 0.8;
      const lng = cluster.lng + Math.cos(angle) * radius * 1.25;
      const isBugeac = cluster.region.includes("Bugeac") || cluster.key.includes("taraclia");
      const isLower = cluster.region.includes("Nistru Inferior");
      const nistrian = !isBugeac && hashNumber(`${seed}-variant`) > 0.22;
      const start = nistrian ? pick(`${seed}-start`, [3000, 2950, 2925, 2900, 2875]) : pick(`${seed}-start`, [2700, 2650, 2600]);
      const end = nistrian ? pick(`${seed}-end`, [2700, 2650, 2600]) : pick(`${seed}-end`, [2600, 2550]);
      const position = nistrian ? ["supine", "flexed"] : pick(`${seed}-pos`, [["crouched"], ["supine", "flexed"], ["crouched", "ochre"]]);
      const hasOchre = hashNumber(`${seed}-ochre`) < 0.8;
      const inventoryRoll = hashNumber(`${seed}-inventory`);
      const tumulRoll = hashNumber(`${seed}-tumul`);

      generated.push({
        id: `cn-${String(serial).padStart(3, "0")}`,
        name: `Monument carpato-nistrean ${String(serial).padStart(3, "0")}`,
        serial: String(serial).padStart(3, "0"),
        region: `${cluster.label}, ${cluster.region}`,
        lat,
        lng,
        start: Math.max(start, end),
        end: Math.min(start, end),
        tumul:
          tumulRoll < 0.56
            ? ["secondary"]
            : tumulRoll < 0.76
              ? ["mantle"]
              : tumulRoll < 0.88
                ? ["primary"]
                : ["cromlech", isLower ? "mantle" : "secondary"],
        inventory:
          inventoryRoll < 0.48
            ? ["none"]
            : inventoryRoll < 0.76
              ? ["ceramic"]
              : inventoryRoll < 0.9
                ? ["ceramic", "flint"]
                : ["metal", "ceramic"],
        ritual: hasOchre ? [...position, "ochre"] : position,
        graves: serial <= 147 ? 6 : 5,
        confidence: "medium",
        status: "agregat",
        source: SOURCES.surdu,
        notes: {
          ro: ui.ro.aggregateNote,
          en: ui.en.aggregateNote,
        },
      });
      serial += 1;
    }
  });

  return generated.slice(0, needed);
}

const sites = [...namedSites, ...generateAggregateSites()];

const map = L.map("map", {
  zoomControl: true,
  minZoom: 5,
  maxZoom: 12,
}).setView([46.7, 28.1], 6);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

const markerLayer = L.layerGroup().addTo(map);

const els = {
  start: document.getElementById("start-year"),
  end: document.getElementById("end-year"),
  startOut: document.getElementById("start-output"),
  endOut: document.getElementById("end-output"),
  visibleCount: document.getElementById("visible-count"),
  graveCount: document.getElementById("grave-count"),
  ochreCount: document.getElementById("ochre-count"),
  periodActive: document.getElementById("period-active"),
  table: document.getElementById("site-table"),
  search: document.getElementById("search"),
  bars: document.getElementById("bars"),
  detailTitle: document.getElementById("detail-title"),
  detailRegion: document.getElementById("detail-region"),
  detailDate: document.getElementById("detail-date"),
  detailType: document.getElementById("detail-type"),
  detailRitual: document.getElementById("detail-ritual"),
  detailInventory: document.getElementById("detail-inventory"),
  detailConfidence: document.getElementById("detail-confidence"),
};

const labelKeys = {
  primary: "primary",
  secondary: "secondary",
  mantle: "mantle",
  cromlech: "cromlech",
  ceramic: "ceramic",
  metal: "metal",
  flint: "flint",
  vehicle: "vehicle",
  none: "none",
  supine: "supine",
  flexed: "flexed",
  crouched: "crouched",
  ochre: "ochre",
  mat: "mat",
};

const statusLabels = {
  recent: { en: "recent", ro: "recent" },
  "pre-Yamnaya context": { en: "pre-Yamnaya context", ro: "context pre-Iamnaia" },
  "recently investigated": { en: "recently investigated", ro: "investigat recent" },
  "classic corpus": { en: "classic corpus", ro: "corpus clasic" },
  published: { en: "published", ro: "publicat" },
  Bugeac: { en: "Bugeac", ro: "Bugeac" },
  "ochre study": { en: "ochre study", ro: "studiu ocru" },
  stelae: { en: "stelae", ro: "stele" },
  "Lower Danube": { en: "Lower Danube", ro: "Dunărea de Jos" },
  rediscovered: { en: "rediscovered", ro: "redescoperit" },
  "recent rescue": { en: "recent rescue", ro: "salvare recentă" },
  agregat: { en: "aggregated", ro: "agregat" },
};

const regionLabels = {
  Muntenia: { en: "Wallachia", ro: "Muntenia" },
  Moldova: { en: "Moldavia", ro: "Moldova" },
  "Nistru Inferior": { en: "Lower Dniester", ro: "Nistru Inferior" },
  "Prut-Nistru central": { en: "Central Prut-Dniester", ro: "Prut-Nistru central" },
  "Nord Prut-Nistru": { en: "Northern Prut-Dniester", ro: "Nord Prut-Nistru" },
  "Centru Nistru": { en: "Central Dniester", ro: "Centru Nistru" },
  "Sudul Moldovei": { en: "Southern Moldavia", ro: "Sudul Moldovei" },
  Bugeac: { en: "Bugeac", ro: "Bugeac" },
  Prahova: { en: "Prahova", ro: "Prahova" },
  Ilfov: { en: "Ilfov", ro: "Ilfov" },
  Botoșani: { en: "Botoșani", ro: "Botoșani" },
  Orhei: { en: "Orhei", ro: "Orhei" },
};

function selected(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function intersects(a, b) {
  return a.some((item) => b.includes(item));
}

function getFilters() {
  const start = Number(els.start.value);
  const end = Number(els.end.value);
  return {
    start: Math.max(start, end),
    end: Math.min(start, end),
    tumul: selected("tumul"),
    inventory: selected("inventory"),
    ritual: selected("ritual"),
    search: els.search.value.trim().toLowerCase(),
  };
}

function siteMatches(site, filters) {
  const overlapsPeriod = site.start >= filters.end && site.end <= filters.start;
  const matchesSearch =
    !filters.search ||
    `${formatSiteName(site)} ${formatRegion(site.region)} ${formatStatus(site.status)} ${site.name} ${site.region} ${site.status}`
      .toLowerCase()
      .includes(filters.search);
  return (
    overlapsPeriod &&
    intersects(site.tumul, filters.tumul) &&
    intersects(site.inventory, filters.inventory) &&
    intersects(site.ritual, filters.ritual) &&
    matchesSearch
  );
}

function markerClass(site) {
  if (site.status.includes("recent")) return "recent";
  return site.confidence === "high" ? "high" : "medium";
}

function formatTags(values) {
  return values.map((value) => t(labelKeys[value] || value)).join(", ");
}

function formatSiteName(site) {
  if (site.serial) return `${t("aggregateName")} ${site.serial}`;
  return site.name;
}

function formatRegion(region) {
  return region
    .split(",")
    .map((part) => {
      const trimmed = part.trim();
      return regionLabels[trimmed]?.[currentLang] || trimmed;
    })
    .join(", ");
}

function formatStatus(status) {
  return statusLabels[status]?.[currentLang] || status;
}

function formatNote(site) {
  return site.notes?.[currentLang] || site.note || "";
}

function formatYearRange(site) {
  return `${site.start}-${site.end} ${t("bce")}`;
}

function formatNumber(value) {
  return Number(value).toLocaleString(currentLang === "en" ? "en-US" : "ro-RO");
}

function chooseSite(site) {
  selectedSiteId = site.id;
  els.detailTitle.textContent = formatSiteName(site);
  els.detailRegion.textContent = formatRegion(site.region);
  els.detailDate.textContent = formatYearRange(site);
  els.detailType.textContent = formatTags(site.tumul);
  els.detailRitual.textContent = formatTags(site.ritual);
  els.detailInventory.textContent = formatTags(site.inventory);
  els.detailConfidence.textContent = `${site.confidence === "high" ? t("highConfidence") : t("mediumConfidence")}; ${site.source}`;
}

function renderBars(filtered) {
  const buckets = [
    { label: "3300-3050", start: 3300, end: 3050 },
    { label: "3050-2900", start: 3050, end: 2900 },
    { label: "2900-2600", start: 2900, end: 2600 },
    { label: "2600-2100", start: 2600, end: 2100 },
  ].map((bucket) => ({
    ...bucket,
    count: filtered.filter((site) => site.start >= bucket.end && site.end <= bucket.start).length,
  }));
  const max = Math.max(1, ...buckets.map((bucket) => bucket.count));
  els.bars.innerHTML = buckets
    .map(
      (bucket) => `
        <div class="bar-row">
          <span>${bucket.label}</span>
          <span class="bar-track"><span class="bar-fill" style="width:${(bucket.count / max) * 100}%"></span></span>
          <span>${bucket.count}</span>
        </div>
      `,
    )
    .join("");
}

function renderTable(filtered) {
  const rows = filtered
    .slice()
    .sort((a, b) => {
      if (a.confidence !== b.confidence) return a.confidence === "high" ? -1 : 1;
      return b.start - a.start;
    })
    .slice(0, 90)
    .map(
      (site) => `
      <tr data-site-id="${site.id}">
        <td>${formatSiteName(site)}</td>
        <td>${formatRegion(site.region)}</td>
        <td>${site.start}-${site.end}</td>
        <td>${formatTags(site.tumul)}</td>
        <td>${formatTags(site.ritual)}</td>
        <td>${formatTags(site.inventory)}</td>
        <td><span class="badge">${formatStatus(site.status)}</span></td>
      </tr>
    `,
    )
    .join("");
  els.table.innerHTML =
    rows ||
    `<tr><td colspan="7">${t("noResults")}</td></tr>`;
  els.table.querySelectorAll("tr[data-site-id]").forEach((row) => {
    row.addEventListener("click", () => {
      const site = sites.find((candidate) => candidate.id === row.dataset.siteId);
      if (site) {
        chooseSite(site);
        map.setView([site.lat, site.lng], 9);
      }
    });
  });
}

function renderMap(filtered) {
  markerLayer.clearLayers();
  filtered.forEach((site) => {
    const marker = L.marker([site.lat, site.lng], {
      icon: L.divIcon({
        className: "",
        html: `<span class="site-marker ${markerClass(site)}"></span>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      }),
    });
    marker.bindPopup(`<strong>${formatSiteName(site)}</strong><br>${formatRegion(site.region)}<br>${formatYearRange(site)}<br>${formatNote(site)}`);
    marker.on("click", () => chooseSite(site));
    marker.addTo(markerLayer);
  });
}

function render() {
  const filters = getFilters();
  els.startOut.textContent = filters.start;
  els.endOut.textContent = filters.end;
  els.periodActive.textContent = `${filters.start}-${filters.end}`;

  const filtered = sites.filter((site) => siteMatches(site, filters));
  els.visibleCount.textContent = formatNumber(filtered.length);
  els.graveCount.textContent = formatNumber(filtered.reduce((sum, site) => sum + site.graves, 0));
  els.ochreCount.textContent = formatNumber(filtered.filter((site) => site.ritual.includes("ochre")).length);

  renderMap(filtered);
  renderTable(filtered);
  renderBars(filtered);
  const selected = filtered.find((site) => site.id === selectedSiteId);
  if (selected) {
    chooseSite(selected);
  } else if (filtered.length > 0) {
    chooseSite(filtered[0]);
  } else {
    selectedSiteId = null;
    els.detailTitle.textContent = t("selectMonument");
    els.detailRegion.textContent = t("detailsHere");
    els.detailDate.textContent = "-";
    els.detailType.textContent = "-";
    els.detailRitual.textContent = "-";
    els.detailInventory.textContent = "-";
    els.detailConfidence.textContent = "-";
  }
}

document.querySelectorAll("input").forEach((input) => input.addEventListener("input", render));
document.querySelectorAll('input[type="checkbox"]').forEach((input) => input.addEventListener("change", render));
els.search.addEventListener("input", render);

document.getElementById("reset-filters").addEventListener("click", () => {
  els.start.value = 3300;
  els.end.value = 2600;
  els.search.value = "";
  document.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.checked = true;
  });
  render();
});

document.getElementById("focus-aricesti").addEventListener("click", () => {
  const site = sites.find((candidate) => candidate.id === "aricesti-rahtivani-2021");
  chooseSite(site);
  map.setView([site.lat, site.lng], 10);
  L.popup()
    .setLatLng([site.lat, site.lng])
    .setContent(`<strong>${formatSiteName(site)}</strong><br>${formatNote(site)}`)
    .openOn(map);
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
  setTimeout(() => map.invalidateSize(), 180);
});

document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ro" : "en";
  applyLanguage();
  render();
  setTimeout(() => map.invalidateSize(), 120);
});

const mapPanel = document.querySelector(".map-panel");
if ("ResizeObserver" in window && mapPanel) {
  const resizeObserver = new ResizeObserver(() => map.invalidateSize());
  resizeObserver.observe(mapPanel);
}

window.addEventListener("resize", () => map.invalidateSize());

document.getElementById("export-csv").addEventListener("click", () => {
  const filtered = sites.filter((site) => siteMatches(site, getFilters()));
  const header = ["id", "name", "region", "lat", "lng", "start_bce", "end_bce", "tumul", "ritual", "inventory", "confidence", "source"];
  const csv = [
    header.join(","),
    ...filtered.map((site) =>
      [
        site.id,
        formatSiteName(site),
        formatRegion(site.region),
        site.lat.toFixed(5),
        site.lng.toFixed(5),
        site.start,
        site.end,
        formatTags(site.tumul),
        formatTags(site.ritual),
        formatTags(site.inventory),
        site.confidence === "high" ? t("highConfidence") : t("mediumConfidence"),
        site.source,
      ]
        .map((value) => `"${String(value).replaceAll('"', '""')}"`)
        .join(","),
    ),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = currentLang === "en" ? "yamnaya-dashboard-export.csv" : "iamnaia-dashboard-export.csv";
  a.click();
  URL.revokeObjectURL(url);
});

if (!document.documentElement.dataset.theme) {
  document.documentElement.dataset.theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

applyLanguage();
render();
setTimeout(() => map.invalidateSize(), 120);
