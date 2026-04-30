# Yamnaya/Iamnaia Atlas 3300-2600 BCE

Interactive bilingual dashboard for exploring Yamnaya/Iamnaia tumuli and burial monuments in Eastern Europe, with a focus on the Carpathian-Dniester area, the north of the Lower Danube and recently investigated sites such as Ariceștii-Rahtivani.

The interface includes an English/Romanian language toggle, allowing the dashboard to be used both by an international audience and by Romanian-speaking users.

## Features

- Interactive map of Yamnaya/Iamnaia monuments and tumuli
- English/Romanian language switch
- Period filter for the 3300-2600 BCE horizon
- Tumulus type filters: primary, secondary, new mound mantle, cromlech/ditch
- Grave-goods filters: ceramics, metal, flint/bone, vehicle/wood, reduced inventory
- Funerary ritual filters: supine position, raised/flexed knees, crouched lateral position, red ochre, matting/wood
- Selected-site detail panel
- Filterable monument table
- CSV export
- Responsive desktop and mobile layout

## Data model

The dashboard includes a working corpus of 262 Carpathian-Dniester monuments and 1,558 graves, modeled as an aggregated exploratory layer.

Exact coordinates are retained only for named sites. Aggregated points are intended for visual exploration and should not be interpreted as official archaeological coordinates. For academic publication, formal GIS work or export-grade research, the aggregated layer should be replaced with a verified site-by-site gazetteer.

## Main sources

- Victoria Surdu, “Cultura Iamnaia în spaţiul carpato-nistrean: probleme şi perspective”
- Preda-Bălănică, Frînculeasa, Heyd et al., “The Yamnaya Impact North of the Lower Danube”
- Frînculeasa, “Earthen burial mounds and the Coțofeni Culture south of the Carpathians”
- University of Helsinki note on the Yamnaya burial excavated at Ariceștii-Rahtivani, 2021
- Neculai Bolohan and Ciprian-Cătălin Lazanu, “Plant textiles in a grave mound of the Early Bronze Age in eastern Romania”
- Neculai Bolohan, Florica Mățău, Mitică Ciorpac and Dragoș Lucian Gorgan, “What can aDNA analysis tell us more on an old funerary discovery?”

## UAIC Iași research context

The dashboard also references selected work by Neculai Bolohan from Alexandru Ioan Cuza University of Iași. These references are used as methodological context for Early Bronze Age burial interpretation in eastern Romania, especially for organic funerary traces, textile remains, ancient DNA and mobility.

They do not replace the Carpathian-Dniester Yamnaya/Iamnaia corpus, but they help frame why the dashboard includes categories such as matting/wood, ochre, funerary ritual, confidence level and future research potential.

## Technologies

- HTML
- CSS
- JavaScript
- Leaflet.js
- OpenStreetMap tiles

## GitHub Pages deployment

This is a static project and can be hosted for free with GitHub Pages.

Steps:

1. Upload these files to the repository root:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `README.md`
2. Go to `Settings`.
3. Open `Pages`.
4. Select `Deploy from a branch`.
5. Choose the `main` branch and `/root` folder.
6. Save.

The public URL will look like:

```text
https://username.github.io/repository-name/
```

If the page does not open:

1. Confirm that `index.html` exists in the branch/folder selected in `Settings -> Pages`.
2. Wait 1-3 minutes after enabling Pages, then hard refresh (`Ctrl+F5`).
3. Verify the Pages status in `Settings -> Pages` and open the exact published URL shown there.
4. If the repository is private, ensure your plan supports private Pages, or make the repository public.
5. Check Actions/Pages build logs for deployment errors (missing branch, wrong folder, or disabled Pages source).

## License

Experimental project for visualization, education and preliminary research.

---

# Atlas Iamnaia 3300-2600 î.Hr.

Dashboard interactiv bilingv pentru explorarea tumulilor și monumentelor funerare Yamnaya/Iamnaia din Europa de Est, cu focus pe spațiul carpato-nistrean, nordul Dunării de Jos și situri investigate recent precum Ariceștii-Rahtivani.

Interfața include comutare engleză/română, astfel încât dashboardul să poată fi folosit atât de un public internațional, cât și de utilizatori românofoni.

## Funcționalități

- Hartă interactivă cu monumente și tumuli Iamnaia/Yamnaya
- Switch de limbă engleză/română
- Filtru cronologic pentru orizontul 3300-2600 î.Hr.
- Filtre după tip tumul: primar, secundar, manta nouă, cromlech/șanț
- Filtre după inventar funerar: ceramică, metal, silex/os, vehicul/lemn, inventar redus
- Filtre după ritual funerar: decubit dorsal, genunchi ridicați, chircit lateral, ocru roșu, rogojină/lemn
- Panou de detalii pentru situri selectate
- Tabel filtrabil cu monumente
- Export CSV
- Layout responsive pentru desktop și mobil

## Date

Dashboardul include un corpus de lucru de 262 monumente carpato-nistrene și 1.558 morminte, modelate ca strat agregat pentru explorare vizuală.

Coordonatele exacte sunt păstrate doar pentru siturile identificate nominal. Punctele agregate nu trebuie interpretate ca poziții arheologice oficiale sit-cu-sit. Pentru utilizare academică, GIS sau publicare formală, stratul agregat trebuie înlocuit cu un gazetteer verificat.

## Context de cercetare UAIC Iași

Dashboardul include și referințe selectate la lucrări ale lui Neculai Bolohan de la Universitatea „Alexandru Ioan Cuza” din Iași. Acestea sunt folosite ca fundal metodologic pentru interpretarea mormintelor din epoca bronzului timpuriu în estul României, mai ales în legătură cu urme organice funerare, textile, ADN antic și mobilitate.

Aceste referințe nu înlocuiesc corpusul carpato-nistrean Iamnaia/Yamnaya, dar ajută la explicarea categoriilor precum rogojină/lemn, ocru, ritual funerar, nivel de certitudine și potențial de cercetare viitoare.

## Deploy GitHub Pages

Proiectul este static și poate fi publicat gratuit prin GitHub Pages. Încarcă fișierele în repository, apoi activează `Settings` → `Pages` → `Deploy from a branch` → `main` → `/root`.
