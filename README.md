# Hebron - A changing landscape

An English-language, place-based story built with JavaScript, MapLibre GL JS, HTML and CSS.

Live: https://tommihab.github.io/Hebron-StoryMap/

## Included now

The story has 13 topics and 54 slides. Each topic has its own numbered slides and a header entry; arrow controls reveal further topics.

- Khirbet al-Fakheit: high-resolution building segmentation and change candidates, 2021-2023.
- Al Fawwar: filtered v2 built-up change and class-specific visual checks.
- Regional change: regional MSAVI2 vegetation decline and Dynamic World probability changes, followed by the annual persistence analysis, with both original public ArcGIS Experiences and a methods comparison.
- Wadi Sa'ir: object-based Random Forest tree-cover classification, presentation figures and limitations.
- Within Regional change: Axcel's annual Sentinel-2 Random Forest workflow, persistence rules, 351 ha during 2021-2025 and separate provisional 2026 detections.
- Locality expansion: public ArcGIS swipe app, 1 km proximity-assignment method and reported 2026 areas (337, 11.5, 39 and 31 ha). Proximity is not ownership or builder identification.
- Olives and vineyards: georeferenced 2020, 2026 and loss raster overlays directly in the map. Class 1 is olives and class 2 vineyards, confirmed by Tommi on 6 December 2026. Each numbered slide selects one layer.
- Reference context: native reference polygons, project/administrative geography and category-count reconciliation.
- Settlement products: WSF first-detection methods, documented area results and unfinished validation.
- Night lights: two slides, including the native 2020–2025 radiance-sign layer and separate monthly chart.
- Radar: five slides with the saved candidate figure, track/method, geometry correction, noise comparison, inconclusive OCHA test and validation limits.
- Population: three slides with source-table comparisons and native 2020 Q2/2025 Q3 Populace overlays using shared display classes.
- Overview and Contributors credit all four groups and their 15 members.

The Al-Fakhit and Wadi Sa'ir POICA report cards retain their text, dates and links. Article photographs and picture previews have been removed from the story.

The Basemap selector offers Esri Light Gray Canvas (default) and World Imagery; 3D terrain, exploration and overview controls are retained. Analysis figure / Story map switches between an original result figure and the orientation map where available; Expand map gives figures more room. The original study boundaries remain, alongside context polygons, the documented SAR extent, native VIIRS and Populace layers, and crop overlays. No missing SAR candidate geometry is reconstructed from figures. The small AOI inset has been removed; legends and persistent regional AOI outlines are retained.

## Missing data and sources

These are the concrete inputs needed for the next improvements. Existing summaries can be read now; the richer layers and quantitative comparisons below remain pending.

| Priority | Needed source or data | Preferred contents / format | What it enables |
|---|---|---|---|
| High | Crop-classification and loss methodology | Code/notebook, satellite/product and dates, training labels, model, seasonal compositing, loss formula including crop-to-crop switches, background/NoData definition and independent validation | Interpret the supplied GeoTIFFs and calculate defensible areas. Files and class names are now available; methods and validation are still missing |
| High | Exact locality-assignment exports | Patch GeoJSON/GPKG with area, category and distances; exact reference releases, priority/overlap rules and per-category area CSV | Reconcile the rounded 418.5 ha sum with the separate 418.91 ha regional result and split inside-boundary from nearby assignments |
| High | VIIRS time series and processing | Monthly CSVs, product/version, masks, aggregation/difference formula, radiance units and extraction polygons | Reproducible charts and quantitative comparison. The native difference raster is now included; the chart uses 100 m focus buffers, not the WSF 1.5 km catchments |
| High | Original high-resolution night-lights figure and creator credit | Original PNG/SVG/PDF or plotting code; confirmed author/group credit | Sharper export and full provenance. The current chart is the 1280-pixel Drive viewer preview linked to the supplied original file |
| High | Sentinel-1 candidate and tested-building layers | GPKG/GeoJSON with building ID, geometry, candidate type/tier, dates, scores and tested coverage | Real candidate markers, footprint overlays and selected-building comparisons. Masafer Yatta is reported outside the tested SAR area |
| High | SAR reproducibility and independent validation | hebron_tools.py, exact modified pygeofetch modules/environment, labelled buildings and a quiet-period reference | Methods are now documented from the delivered notebook. Building validation was skipped; the OCHA test is not above chance. Injection power is not classification accuracy |
| High | Remaining population inputs | Original WorldPop 2020/2025 TIFFs, producer release/unit metadata, authoritative geocoding and independent local/census counts | Populace rasters and group summary workbooks are now available. Confirm people-per-cell interpretation and shared AOIs before quantitative reuse |
| High | Authoritative vegetation run and exports | Confirm period (2026 versus 2025-2026), baseline, masks, thresholds, class legend, GeoTIFFs and area CSVs | Reconcile the four-category 10.33 km2 significant-loss figure with the documented 457.23 ha workflow; do not combine these versions |
| High | Georeferenced optical outputs | GeoTIFF/COG/tile services for Khirbet building masks, Wadi classifications/change and Fawwar v2 gains/losses, with valid-data masks and CRS | Genuine historical map overlays and swipe comparisons rather than presentation figures |
| High | Wadi image-window / classification-ROI relationship | Exact classification ROI and export metadata; reconcile README 1 km square and presentation 1.27 km2 AOI | Correct boundary overlay and area denominators. Only the documented location marker is currently plotted |
| Medium | Existing-product exports from the supplied Colab | lulc_area_timeseries.csv, lulc_trends.csv, transition matrices, product/version metadata and masks | Common-period comparisons; the saved notebook uses different end years for Dynamic World, Esri, WorldCover and MODIS |
| Medium | Remaining WSF exports and validation | Clipped first-detection GeoTIFF/GeoPackage, sample/review files and FAIR datapackage | Script, methods, tables and maps now support the WSF chapter; missing source exports and unfinished review prevent direct WSF overlays and accuracy claims |
| Medium | Dated incident locations and verification records | Event ID, source URL, date, point/footprint with positional uncertainty, verification notes and matched imagery dates | Match contextual news reports to specific image candidates without inferring causation from proximity |
| Medium | Structured OCHA displacement / incident records | Dated event data, release/version, geometry/uncertainty and deduplication rules | The ArcGIS package contains an RGB OCHA map image, not a structured event table; it cannot provide the requested reproducible overlay |
| Medium | Matched agricultural reference data | Updated census statistics and geometry aligned to the project AOI | The PCBS/MoA 2021 Hebron table is now included; it cannot validate crop-raster losses across a different extent and period |
| Medium | Dataset/photo and group credits | Confirm chart creator, exact population/SAR source credits, photo reuse metadata | Complete contribution and source attribution without silently changing existing names |

## Sources and interpretation

Main analysis repository: https://github.com/tommihab/Hebron-Analysis-Earth-Observation

Optical source files and the repository presentation are pinned to commit cddb439bc68c6d3392ce99f4d3e9834a57976661. The repository presentation PDF was matched to blob e27ecbcabdb0c20b4d234d29c3e21cea81e67bf5. Figures retain their source attribution. This repository does not relicense third-party imagery or report photographs.

Joint StoryMap and group credits:
https://storymaps.arcgis.com/stories/6ca38338e4ef4b94b66eec23d6ddc292

Supporting document:
https://docs.google.com/document/d/1ip4EA4dvlKMehlGKXYhq1mT7JiV8bIg4ITJkU3FpU3Q/edit?tab=t.0

Supplied code, reviewed without running or altering it:
https://colab.research.google.com/drive/1Ux05qu2jTJUxtIXInMCYniJkdU1bgaQo?usp=sharing

Monthly-radiance chart:
https://drive.google.com/file/d/1Wsp8gZOx2STh2PgGItqEd1CqjcytMs-c/view

The chart covers 2020-2026 and twelve panels, including Telem. It is not the same period as the document's separate 2020-2025 net-change map. Axes use nW/cm2/sr and different vertical scales. Its colours classify radiance gain/loss, not construction, population change or displacement. No numerical trends were inferred from chart pixels.

POICA report sources (prepared by Land Research Center):
- Al-Fakhit: https://poica.org/2022/01/the-occupation-demolishes-residential-and-agricultural-facilities-in-the-village-of-al-fakhit-in-masafer-yatta-south-of-hebron/
- Wadi Sa'ir: https://poica.org/2022/08/the-occupation-uproots-olive-trees-to-expand-a-military-point/

Reported event dates are 12 January 2022 and 29 August 2022. They are distinct from the page publication dates and URL months. Article photographs are no longer displayed. Tree-cover area is not a tree count; no reported facility or tree has been independently matched to an EO candidate here.

See [SOURCE_REVIEW.md](SOURCE_REVIEW.md) for the earlier detailed review, consistency issues, notebook checks and recommended source reconciliation. Since that review, the available night-lights, SAR and population summaries and the evidence-reading guide have been added; the missing spatial data and validation remain outstanding.

## Important version distinctions

- Khirbet uses the final documented notebook statistics, not differing earlier presentation values. The outputs remain unvalidated classification results.
- Fawwar uses the revised v2 README. Older output CSVs/figures from a different run are not combined with those numbers. Its balanced 62/80 visual agreement is not area-weighted accuracy.
- Regional Hebron compares June-September 2020-2022 against 2026: 457.23 ha potential vegetation loss, 418.91 ha expansion, 7.47 ha reduction and 11.89 ha overlap. The overlap is included in both categories, not an additional area or proof of causation.
- Wadi uses SLIC/Random Forest land-cover classification, not the building-model reference in its README introduction. Reported gain/loss is 0.41/0.24 ha, with arithmetic net +0.17 ha; AOI boundaries are unresolved.
- Part 2 uses 100-tree Random Forest classifications and a persistence rule. Its 351 ha for 2021-2025 is separate from 431 ha provisional in 2026. Clear-signal disappearance is 18.5 ha, separate from 21.3 ha low confidence. Reference-sample agreement of 0.91 does not validate change independently.
- SAR counts and population observations are attributed to the original joint StoryMap, not newly reproduced results. The AOI orientation outline is not asserted to be their exact tested coverage.

## App and code

The deployable app is entirely in index.html: CSS, story-data JSON, layer-data JSON and JavaScript. No build step or API key is required to serve this published version. The editable local source uses app.js, styles.css, data/chapters.json and data/layers.json; scripts/build.cjs bundles them. Local image assets are embedded with their correct MIME types. Do not edit base64 image strings by hand.

Existing public ArcGIS Experience:
https://experience.arcgis.com/experience/b3d5ab018e5e46ba85facca4bc0b9f58

Part 2 embedded comparison (public access confirmed 6 December 2026):
https://experience.arcgis.com/experience/ab4d4a9387c14c509fc71211be23ab47

ArcGIS camera/controls are not synchronised with MapLibre. Street/satellite basemaps and Mapzen terrain provide orientation, not date-matched evidence or a local survey DTM. Source presentation maps are static figures, not georeferenced overlays.

## Crop overlays and locality app

Locality map: https://zgis.maps.arcgis.com/apps/instant/basic/index.html?appid=6869ab86404c49e99d1428cb2a0c70ec

Reference data: https://data.humdata.org/dataset/state-of-palestine-settlements

Crop data: https://drive.google.com/drive/folders/10Xge8b3U5q8n7BgHq11QG24jA2X0m28x

The crop folder contains GeoTIFFs, not a crop shapefile. The editable project retains the original EPSG:4326 grids in data/crops, with hashes, transforms and value counts in metadata.json. scripts/prepare_crops.py creates transparent PNG overlays in EPSG:3857 using nearest-neighbour sampling at a 10 m display grid. This display conversion does not establish original sensor resolution. Exact projected corners place the overlays on MapLibre; all three PNGs are embedded in the published index.html, independent of Drive permissions. Class 0 is transparent and is not interpreted as verified crop absence. The grids extend beyond the project AOI and were not clipped further.

The supplied loss raster is displayed independently, without recomputing change or totals. Its formula, crop-to-crop switch handling, acquisition dates and validation are still needed. Crop results remain separate from the MSAVI2 workflow. Agricultural context comes from the original joint StoryMap; its vegetation-index totals and vineyard photographs are not measurements from these rasters.

Locality categories describe spatial proximity rather than ownership or actors. Their rounded areas sum to 418.5 ha; exact exports are needed to reconcile them with the separate regional 418.91 ha total. ArcGIS camera/controls are independent of MapLibre.

## Study boundaries

The four regional AOIs preserve supplied geometry with popup HTML and altitude removed. Khirbet's 1 km square follows the notebook construction in EPSG:28191. Fawwar's camp geometry was projected from its stored EPSG:3857 into analysis EPSG:2039 before measuring and buffering 200 m; the ring excludes the camp. Reported statistics apply to valid analysis pixels and need not equal geometric boundary area.

## Dependencies and attribution

- MapLibre GL JS 5.6.1 (BSD-3-Clause): https://maplibre.org/
- OpenStreetMap: https://www.openstreetmap.org/copyright and https://operations.osmfoundation.org/policies/tiles/
- Mapzen terrain: https://github.com/tilezen/joerd/blob/master/docs/attribution.md
- Esri World Imagery: Esri, Vantor, Earthstar Geographics and the GIS User Community. Service: https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer
- Report photographs: Land Research Center, via POICA. Supplied chart and presentation figures retain project/source credits. Other groups are credited in their topic and original joint StoryMap.

## Validation and publishing

Content schema, topic contiguity, coordinate ranges, image/source metadata, table shapes and bundled JavaScript syntax are checked locally. Live browser checks cover the topic navigation, article cards without images, chart/figure viewer and view transitions. No new EO accuracy assessment is claimed.

For GitHub Pages: Settings > Pages > Deploy from a branch > main > / (root).

## Persistent AOIs and public Part 2 map

The four supplied regional AOI outlines remain visible in every MapLibre slide, including crop, night-light and population slides. The original geometry is preserved and outlines are drawn above raster overlays. The small AOI overview inset has been removed at the user’s request. Original embedded-app and figure legends remain available; their cameras and layers are independent. Local Khirbet and Fawwar boundaries remain specific to their topics.

The Part 2 Experience now loads publicly and is embedded directly, with English controls requested. ArcGIS swipe, Story map and Analysis figure select the interactive app, AOI map and presentation figure. The locality-expansion topic uses the requested title, five-category method, 1 km buffers and the supplied reported areas; it is one topic rather than a duplicated app.

## Group archive review and next priorities

See [GROUP_PROJECT_REVIEW.md](GROUP_PROJECT_REVIEW.md) for the full source inventory, evidence-to-slide mapping, corrections, missing inputs and suggested next steps. The 152 MB archive was inspected through its presentations, notebooks and saved outputs, workbooks, geodatabase, nested ZIPs and ArcGIS package contents. No analysis/authentication cells were run. The review distinguishes missing files from methods/results that are now supplied.

The strongest next step is a candidate-review workflow with aligned dated high-resolution imagery and independent labels. Then harmonise AOIs/dates, obtain machine-readable monthly series and missing candidate/optical outputs, and add common selectors and a small set of validated cross-source case studies. The headline gaps are validation, SAR spatial exports/helper code, optical change rasters, crop methods, structured event records and exact source/version/units metadata.

Native population colours follow the supplied script’s people-per-original-40-m-cell interpretation, not the presentation’s loose density label; 2020 Q2 and 2025 Q3 use the same breaks. Reprojection is for display, not total calculation. The native VIIRS layer shows sign only; no magnitudes or trends are inferred without processing metadata. The archive’s OCHA map image is not used as event data.

## Default basemap

The default uses Esri Light Gray Canvas. Satellite imagery remains selectable. The analysis tiles and ArcGIS embeds use their own mapped colours.

## Context expansion and narrative order (7 December 2026)

Revisited all 23 Context slides and inspected their embedded graphics. Added the original VIIRS Gain Loss Map from Existing Products (not the Context folder), preserving its six-class legend and credits. The georeferenced sign overlay remains available via Story map. Added the historical OCHA map (printed July 2018, rather than the date of the separate linked 2019 report), ACLED's Hebron affected-location table (2026 is partial through 11 September), PCBS/MoA agricultural census totals, and the Context group's Zanuta, Halhul and vineyard aerial comparisons. Screenshot dates and Kerem Navot attribution follow the presentation; exact acquisition metadata and original publication URLs remain missing. Comparisons retain different framing and seasonal conditions and are not validation or evidence of causation. News article thumbnails have been removed while retaining linked reports.

The narrative now follows: overview → reference context → regional optical change → locality expansion → WSF comparison → Khirbet al-Fakheit → Al Fawwar → Wadi Sa'ir → olives and vineyards → radar → night lights → population → sources together → next steps. Regional extent and definitions come first, then construction evidence, local examples, agricultural interpretation and complementary evidence.

Hebron AOI and Built-up change Part 2 now share **Regional change**, with a methods comparison and continuous within-topic numbering. Both original apps switch by slide. The 418.91 ha baseline-to-2026 result and ~351 ha 2021–2025 persistence result remain distinct; neither is added to the other. Existing chapter anchors are preserved.

Still needed for these additions: original dated imagery and georeferenced extents; primary incident links for Zanuta; original Kerem Navot publication and reuse details; an updated access-restriction dataset for the study years; complete VIIRS product/unit/compositing metadata. No extra causal claims or percentage losses are inferred from screenshots. Crop validation, native optical change exports, SAR candidate geometry and matched spatial/temporal denominators remain the main analytical gaps.

## Editorial revision and Halhul POI

Reviewed every chapter against the supplied project materials. Reduced narrative paragraphs from 5747 to 1977 words (excluding tables, captions and credits). Removed ten repetitive interpretation/advice slides, all grey note boxes and the generic Analysis and source documentation links. Retained documented methods, results, original legends, report links and source-reported validation status. Data gaps and reviewer recommendations stay in this README and the source review, outside the narrative. All 15 contributors are credited in Overview and Contributors.

Current order: Overview → Reference context → Settlement products → Regional change → Locality expansion → Khirbet al-Fakheit → Al Fawwar → Wadi Sa’ir → Olives and vineyards → Radar → Night lights → Population → Contributors. WSF provides the existing-product reference before the regional optical analyses.

Halhul's clickable H marker opens its crop-topic slide. Position comes from a point inside the delivered Halhul locality polygon (Context/Vector/hackathlon.gdb, Palestinian_localities_Hebron, NAME=Halhul, OBJECTID_1=755), transformed to EPSG:4326. It locates the town; it is not an inferred footprint or centre of the screenshots. Source coordinates and derivation are retained in the editable project's data/halhul_poi.json.

## Locality legend, Fawwar outline and narrative follow-up

Locality expansion has a four-colour embedded-map legend: Palestinian localities (pink), Israeli settlements (blue), Israeli outposts (red), newly observed buildings in 2026 (purple). Labels follow Tommi's supplied key. It is not applied to unrelated native layers.

Fawwar's ring has an inner outline coincident with the camp boundary. The camp outline is now drawn last, in brighter orange at 4 px, so the teal inner boundary cannot cover it. Geometry is unchanged.

Night lights opens with the 2020–2025 gain/loss map, followed by the January 2020–September 2026 graphs. Original chapter anchors remain valid. Figure mode resets on entry to each night-lights slide.

Reviewed https://arcg.is/DHm5C4 again; it resolves to https://storymaps.arcgis.com/stories/6ca38338e4ef4b94b66eec23d6ddc292. Added its MSF research question and the WSF hotspot areas after checking the workbook (Humsah 16.7 ha, Beit Ummar 15.0 ha, Qilqis 12.5 ha; 1.5 km catchments). Added olive/grape census areas, verified against PCBS/MoA book2671, page 240 (54,966 and 12,425 dunums; 73.6% and 16.6% of tree horticulture).

Narrative now uses map/graph/analysis wording and first-person project language. Source credits remain. The older StoryMap's different WSF totals, earlier-run population correlation, category-based outpost growth claim and different vegetation-run totals were not merged into current results. The contributor credit uses Luyao Zhang, as confirmed by Tommi.

## PDF feedback and map sources

West_Bank_GeoHum_Analysis.pdf informed the opening credits, project question, image captions and the agricultural context. The opening uses the [2017 PCBS census](https://www.pcbs.gov.ps/Downloads/book2470.pdf#page=190) and the existing governorate boundary layer. The optical author credit follows the submitted PDF and joint StoryMap spelling, Luyao Zhang.

The [vegetation web map](https://arcg.is/iayGL4) publishes all four classes as one cached map service. The StoryMap labels the classes from the submitted slide. Its 2020–2022 to 2025–2026 comparison is distinct from the 2026-only potential decline analysis. The [VIIRS web map](https://www.arcgis.com/apps/mapviewer/index.html?webmap=82f4976efe2e4fa7bb503a5578a799e9) supplies the interactive radiance tiles. Its original viewer provides the focus and OCHA overlays. The separate SAR–population web map required sign-in, so its population source, units and class boundaries could not be verified.

The vineyard swipe uses the two Kerem Navot figures already supplied with the project. [The original publication](https://www.972mag.com/israel-wine-industry-west-bank-settlers/) credits Marta Vidal and Meriem Laribi.

## Khirbet interpretation and combined crop maps

The Khirbet interpretation includes the supplied observation of shifted building detections and proposed IoU filtering; filtering has not been applied to the reported results. The 2020 and 2026 olive/vineyard classifications each display the same supplied 2020–2026 loss overlay. Vineyard loss is styled red to distinguish it from the purple vineyard classification; class values and mapped locations are unchanged. The separate loss slide has been merged into these two views.

## Performance and deployment

The build now publishes unchanged figures and GeoJSON as separate files with content hashes. Deploy every file in `publish/` together; `index.html` alone is no longer sufficient. Figures retain their original bytes and resolution. The opening HTML decreased from 21,765,833 to approximately 103,149 bytes (99.5%); actual load times depend on the connection and external map services. All 53 slides remain. Analysis layers initialize on first use; inactive image overlays release their map textures. Persistent AOIs stay visible, and loss overlays remain above crop classifications.

## Narrative revisions and Ar-Ratheem POI

The story opens with “A changing landscape in Hebron”. The WSF validation-plan slide and repeated closing contributor table were removed; opening author credits remain. An AI declaration credits ChatGPT 6.2 Sol for coding, formatting and layout support. Image captions no longer include presentation slide numbers. Regional change slide 5 distinguishes the Sentinel-2 pixel/band median RGB composite from the mean Dynamic World probability composite, based on the original GEE scripts. The R marker uses published Khirbet ar Ratheem locality coordinates (35.024944, 31.367888), from https://elevationmap.net/khirbet-ar-ratheem-hebron-ps-1012539365 ; it indicates the community, not a verified vineyard-image footprint. OCHA identifies the community in southern Hebron: https://www.ochaopt.org/content/providing-latrines-southern-west-bank .

## Visual story editor

Open [the story editor](https://tommihab.github.io/Hebron-StoryMap/editor.html). Select a slide, edit text, images, captions, links, tables, contextual reports, map position, POIs or visible layers, and preview the result. Add, duplicate, delete or reorder slides; rename or reorder topics. Appearance and polygon layer settings have separate panels. GeoJSON polygon layers can be imported. The four project AOIs remain persistent.

Drafts save automatically in this browser using IndexedDB. They do not change GitHub or the published story. Download a draft backup before changing devices or clearing browser data. **Download update** creates a ZIP of `index.html`, `editor-data.json`, newly uploaded images/geometry and instructions. Extract the ZIP and upload all included files to the repository root using GitHub’s Upload files page. Existing media files must stay in the repository. No GitHub token is stored or requested.

After publishing an editor update, `editor-data.json` is the current editable content for the online editor. Future code maintenance should read it before rebuilding from the development source, to preserve edits made in the editor. Source files for the editor live in `editor/`; the build produces a self-contained `editor.html`. Run `npm run build`, `npm run check` and `npm run check:editor` to validate changes.

## Shared editing (activation pending account setup)

The editor now includes optional shared saving through a Cloudflare Worker and private D1 storage, with GitHub App sign-in and explicit publication. Source and setup instructions are in `cloud/SETUP.md`. Run `npm run check:shared` to test authorization, conflict handling, media storage and publication against simulated provider services. This does not verify live GitHub authentication. The existing GitHub Pages editor continues using local drafts until the Cloudflare deployment and GitHub App are configured.

## Editor simplification

Removed the separate global Map layers panel and GeoJSON-import interface. Per-slide map settings still let authors select existing layers; the four project AOIs remain persistent.
