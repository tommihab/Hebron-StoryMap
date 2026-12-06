# Hebron - A changing landscape

An English-language, place-based story built with JavaScript, MapLibre GL JS, HTML and CSS.

Live: https://tommihab.github.io/Hebron-StoryMap/

## Included now

The story has 13 topics and 44 slides. Each topic has its own numbered slides and a header entry; arrow controls reveal further topics.

- Khirbet al-Fakheit: high-resolution building segmentation and change candidates, 2021-2023.
- Al Fawwar: filtered v2 built-up change and class-specific visual checks.
- Hebron AOI: regional MSAVI2 vegetation decline and Dynamic World probability changes, with the original public ArcGIS swipe Experience.
- Wadi Sa'ir: object-based Random Forest tree-cover classification, presentation figures and limitations.
- Built-up change - Part 2: Axcel's annual Sentinel-2 Random Forest workflow, persistence rules, 351 ha during 2021-2025 and separate provisional 2026 detections.
- Locality expansion: public ArcGIS swipe app, 1 km proximity-assignment method and reported 2026 areas (337, 11.5, 39 and 31 ha). Proximity is not ownership or builder identification.
- Olives and vineyards: georeferenced 2020, 2026 and loss raster overlays directly in the map. Class 1 is olives and class 2 vineyards, confirmed by Tommi on 6 December 2026. Each numbered slide selects one layer.
- Night lights: four slides using the supplied monthly-radiance chart, its interpretation, differing panel scales and limitations.
- Radar: two slides summarising the SAR group's reported results, with candidate status and validation limits.
- Population: two slides introducing WorldPop/IHME disagreement and a fair comparison with buildings and lights.
- Sources together: two slides comparing the evidence types and the verification needed.
- Overview and Next steps connect these contributions.

The Al-Fakhit and Wadi Sa'ir POICA report cards contain credited thumbnail photographs. Click View picture to open a small accessible picture window; Close picture or Escape closes it. Each preview links to the original report. Original Land Research Center watermarks are retained. The pictures illustrate the reports and are not matched EO observations.

The Basemap selector switches between OpenStreetMap and Esri World Imagery; 3D terrain, exploration and overview controls are retained. Analysis figure / Story map switches between an original result figure and the orientation map where available; Expand map gives figures more room. Seven supplied/reconstructed study-boundary layers remain available. No missing candidate geometries or population rasters have been invented.

## Missing data and sources

These are the concrete inputs needed for the next improvements. Existing summaries can be read now; the richer layers and quantitative comparisons below remain pending.

| Priority | Needed source or data | Preferred contents / format | What it enables |
|---|---|---|---|
| High | Crop-classification and loss methodology | Code/notebook, satellite/product and dates, training labels, model, seasonal compositing, loss formula including crop-to-crop switches, background/NoData definition and independent validation | Interpret the supplied GeoTIFFs and calculate defensible areas. Files and class names are now available; methods and validation are still missing |
| High | Exact locality-assignment exports | Patch GeoJSON/GPKG with area, category and distances; exact reference releases, priority/overlap rules and per-category area CSV | Reconcile the rounded 418.5 ha sum with the separate 418.91 ha regional result and split inside-boundary from nearby assignments |
| High | VIIRS monthly series and extraction metadata | CSV with place ID, month, radiance, unit, valid-observation count; GeoJSON/GPKG extraction polygons; product/version, masks and aggregation statistic | Reproducible interactive charts, matched periods, confidence/quality flags and a mapped night-lights layer |
| High | Original high-resolution night-lights figure and creator credit | Original PNG/SVG/PDF or plotting code; confirmed author/group credit | Sharper export and full provenance. The current chart is the 1280-pixel Drive viewer preview linked to the supplied original file |
| High | Sentinel-1 candidate and tested-building layers | GPKG/GeoJSON with building ID, geometry, candidate type/tier, dates, scores and tested coverage | Real candidate markers, footprint overlays and selected-building comparisons. Masafer Yatta is reported outside the tested SAR area |
| High | SAR methods and validation | Orbit/pass/polarisation, preprocessing, change rules, time series, tier definitions and labelled reference sample | Interpretation of radar changes and class-specific validation; the reported 415 brightening and 88 demolition candidates are not verified event counts |
| High | WorldPop and IHME population grids and summaries | Exact product/release, years, GeoTIFFs, place-level CSVs, units, grid definitions and independent census/reference counts | Side-by-side density maps and defensible local comparisons. Modelled change cannot substitute for measured displacement |
| High | Authoritative vegetation run and exports | Confirm period (2026 versus 2025-2026), baseline, masks, thresholds, class legend, GeoTIFFs and area CSVs | Reconcile the four-category 10.33 km2 significant-loss figure with the documented 457.23 ha workflow; do not combine these versions |
| High | Georeferenced optical outputs | GeoTIFF/COG/tile services for Khirbet building masks, Wadi classifications/change and Fawwar v2 gains/losses, with valid-data masks and CRS | Genuine historical map overlays and swipe comparisons rather than presentation figures |
| High | Wadi image-window / classification-ROI relationship | Exact classification ROI and export metadata; reconcile README 1 km square and presentation 1.27 km2 AOI | Correct boundary overlay and area denominators. Only the documented location marker is currently plotted |
| Medium | Existing-product exports from the supplied Colab | lulc_area_timeseries.csv, lulc_trends.csv, transition matrices, product/version metadata and masks | Common-period comparisons; the saved notebook uses different end years for Dynamic World, Esri, WorldCover and MODIS |
| Medium | WSF annual exports and metadata | Annual raster/vector layers and place-buffer CSVs; product release and consistent 2020-2025/2026 period | A source-consistent WSF chapter and comparison with the Sentinel-2 persistence analysis |
| Medium | Dated incident locations and verification records | Event ID, source URL, date, point/footprint with positional uncertainty, verification notes and matched imagery dates | Match contextual news reports to specific image candidates without inferring causation from proximity |
| Medium | OCHA displacement overlay proposed in the document | Dated event data, release/version, geometry and aggregation rules | A labelled contextual comparison with lights and population; no displacement overlay is currently fabricated |
| Medium | Primary agricultural statistics | Exact PCBS/MoA 2021 census tables and geographic scope | Verify exact agricultural totals before publication; qualitative context is included |
| Medium | Dataset/photo and group credits | Confirm chart creator, exact population/SAR source credits, photo reuse metadata and Ashley/Luyao name variant | Complete contribution and source attribution without silently changing existing names |
| Optional | Larger article photographs | Source-approved high-resolution versions with credit metadata | Larger picture previews; current small credited thumbnails are adequate for article cards |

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

Reported event dates are 12 January 2022 and 29 August 2022. They are distinct from the page publication dates and URL months. The embedded article images are original 300x225 and 225x300 publisher thumbnails, with watermarks and credits retained. Tree-cover area is not a tree count; no reported facility or tree has been independently matched to an EO candidate here.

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

Content schema, topic contiguity, coordinate ranges, image/source metadata, table shapes and bundled JavaScript syntax are checked locally. Live browser checks cover the topic navigation, picture dialogs, chart/figure viewer and view transitions. No new EO accuracy assessment is claimed.

For GitHub Pages: Settings > Pages > Deploy from a branch > main > / (root).

## Persistent AOIs and public Part 2 map

The four supplied regional AOI outlines remain visible in every MapLibre slide, including crop slides. The original geometry is preserved. Embedded ArcGIS maps and presentation figures have an independent, collapsible Project AOIs overview drawn from those same polygons; it is an orientation inset and does not imply synchronised cameras or extra layers inside the hosted ArcGIS apps. Local Khirbet and Fawwar boundaries remain specific to their topics.

The Part 2 Experience now loads publicly and is embedded directly, with English controls requested. ArcGIS swipe, Story map and Analysis figure select the interactive app, AOI map and presentation figure. The locality-expansion topic uses the requested title, five-category method, 1 km buffers and the supplied reported areas; it is one topic rather than a duplicated app.
