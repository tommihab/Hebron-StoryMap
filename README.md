# Hebron — A changing landscape

## Context reports and review of other group analyses

The opening Khirbet al-Fakheit and Wadi Sa'ir slides now include the requested Land Research Center / POICA reports as attributed contextual source cards. Reported event dates are 12 January 2022 (Al-Fakhit) and 29 August 2022 (Wadi Sa'ir). No article images, individual residents' names or unverified incident-to-pixel matches have been added. EO gain/loss statistics and topic slide counts remain unchanged.

See [SOURCE_REVIEW.md](SOURCE_REVIEW.md) for a review of the original joint StoryMap, supporting Google document, Colab code and monthly VIIRS chart, including recommended next topics and source/version issues to resolve.

## Building change detection - Part 2

The current story has seven topics and 28 slides. Axcel Ishimwe's separate Sentinel-2 Random Forest analysis adds seven slides: overview, seasonal inputs and training, persistence rules, annual gains, focus areas, disappearance and limitations. The topic starts at #builtup. Source: code/notebooks/README_OPTICAL_SENTINEL2.md at analysis commit cddb439bc68c6d3392ce99f4d3e9834a57976661, repository presentation pages 22-31, and the linked Google Slides (reviewed directly):
https://docs.google.com/presentation/d/12dkekzb8my-sFD7sYX9lAAbk43zVzeMfpHxUPUj-IGw/edit

Results are kept separate from the earlier Dynamic World topic. Persistent new built-up 2021-2025 is 351 ha (reported 2.7% relative to 12,765 ha in 2020); annual rounded values are 53, 51, 73, 65 and 109 ha, and 115 ha was classified as bare in 2020. The 431 ha first detected in 2026 is provisional. Clear-signal disappearance in 2022-2025 is 18.5 ha; a further 21.3 ha has low confidence. A summary slide mislabels 18.5 ha as new built-up; the dedicated loss slide and README resolve that inconsistency. Reference-sample agreement of 0.91 does not validate change detections independently.

The 500 m grid summarises detections from 10 m pixels. It is not a building-count grid or 500 m classification. "Confirmed" means meeting the study's persistence rule. Five-pixel patches represent approximately 500 square metres. Independent very-high-resolution change validation remains pending.

Original presentation pages 28, 29 and 30 are available as large figures in the map panel; page 27 accompanies the annual results. Analysis figure / Story map switches between the original figure and orientation map. Expand map enlarges the figure. Figures retain their source attribution and are embedded in index.html. They are static figures, not georeferenced raster overlays or a simulated swipe.

The supplied short link https://arcg.is/1aK1fD2 and direct Experience URL below requested ArcGIS sign-in when checked. The comparison remains available as an external link; a sign-in page is not embedded as the default view. Public embedding requires the Experience and its dependent maps/layers to allow public access. Existing public Hebron vegetation swipe embedding is retained separately.
https://experience.arcgis.com/experience/ab4d4a9387c14c509fc71211be23ab47

An English-language, place-based interactive story built with JavaScript, MapLibre GL JS, HTML and CSS. A standalone web story, not an ArcGIS StoryMaps item.

## Included

- Map cameras that move as the reader scrolls.
- 3D terrain toggle, overview and free map exploration.
- Khirbet al-Fakheit optical analysis, 2021–2023: original imagery comparisons, building segmentation, change candidates, statistics and limitations.
- Responsive desktop/mobile layout and reduced-motion support.
- Al Fawwar built-up change: revised v2 methods, filtered gain/loss statistics and class-specific visual checks.
- Seven study-boundary layers: four supplied regional AOIs, the Khirbet 1 km square, the Fawwar camp and its 200 m surrounding ring.
- Space for additional locations and group contributions.

## Code and editing

The complete application is in index.html: CSS in the style block, chapter configuration in the story-data JSON block, optional polygon layers in layer-data, and JavaScript in the final script block. There is no build step or API key. Edit the chapter JSON to add locations, text, figures, source links and camera settings. Coordinates use WGS84 [longitude, latitude]. Set marker: true only for the first chapter of a location. Each ID must be unique.

The final script handles DOM creation, chapter navigation, statistics tables and map cameras. It is JavaScript, not Java.

Internet access is required for MapLibre, basemap, terrain and linked result figures. Figures are pinned to source commit cddb439bc68c6d3392ce99f4d3e9834a57976661. Click them to view the full-size originals.

## Publish

Settings → Pages → Deploy from a branch → main → / (root) → Save.
Expected URL after deployment: https://tommihab.github.io/Hebron-StoryMap/

## Sources and interpretation

Analysis: https://github.com/tommihab/Hebron-Analysis-Earth-Observation
Reference story: https://storymaps.arcgis.com/stories/6ca38338e4ef4b94b66eec23d6ddc292

GeoMOLG RGB orthophotos, 2021–2023; HOTOSM DINOv3 Buildings Small; approximately 30 cm model input; probability threshold 0.30. Building area decreased from 3,268.75 m² (2021) to 3,021.89 m² (2023), a model-detected decrease of 246.86 m² (7.55%). No independent quantitative validation is documented. Potential gain/loss is not confirmed construction/demolition.

Composite figures are displayed alongside the map, not as georeferenced raster overlays. The actual change GeoTIFFs or tile services are required for those overlays. Basemap and terrain provide present-day context, not historical evidence.

## Dependencies and attribution

- MapLibre GL JS 5.6.1: https://maplibre.org/ (BSD-3-Clause; CDN distribution includes notices).
- OpenStreetMap: https://www.openstreetmap.org/copyright and https://operations.osmfoundation.org/policies/tiles/ . No prefetching or bulk download.
- Mapzen terrain: https://github.com/tilezen/joerd/blob/master/docs/attribution.md . Regional terrain is context, not a local high-resolution DTM.
- Figures remain hosted in the analysis repository. This repository does not relicense third-party imagery.

## Credits

Optical group: Ashley Zhang, Rocío López, Axcel Ishimwe and Tommi Haberstock. GeoHumanitarian Action, University of Salzburg. Add further group credits alongside their contributions.

## Validation

Chapter structure, source URL format, image descriptions, statistics table shape and JavaScript syntax checked. Visual browser testing remains pending.
## AOI provenance

The supplied Hebron, Beit Ummar, Dura–Qilqis–Yatta and Masafer Yatta polygons are study/request areas, not administrative boundaries. Their coordinates are preserved; unnecessary exported popup HTML and altitude values are removed. Khirbet's 1 × 1 km window reproduces the notebook's EPSG:28191 square construction around its documented centre.

The Fawwar camp polygon comes from data/fawwar/fawwar_camp_boundary.gpkg in the analysis repository. Its stored CRS is EPSG:3857; it was projected to the analysis CRS EPSG:2039 before measuring area and making the 200 m surrounding ring. The ring excludes the camp. The camp area is approximately 284,034 m². Display boundaries describe geometry; reported analysis statistics use valid image pixels.

## Fawwar source consistency

The Fawwar chapters use README_FAWWAR_BUILTUP_ANALYSIS.md (v2, noise-reduced). The older CSVs and figures in results/Fawwar_buildup_change describe a different run and are not combined with the v2 statistics. No v2 change raster is displayed as an overlay. Potential gain/loss remains classification-based; 8/20 loss samples and 16/20 gain samples were judged correct. The 62/80 overall sample agreement is not an area-weighted map accuracy estimate.

Fawwar's acquisition dates are 2022-02-02 and 2026-01-29. Camp filtered gain/loss: 1,498 / 1,372 m²; surrounding ring: 22,410 / 7,923 m². Net differences of +126 and +14,487 m² are derived from those reported rounded values.
## Topic navigation and regional Hebron update

The header provides six labelled topic dots: Overview, Khirbet al-Fakheit, Al Fawwar, Hebron AOI, Wadi Sa’ir and Next steps. Slide numbers restart at 1 for each topic; Previous, Next slide and Next topic controls connect the sections. All direct chapter URL fragments are retained.

The top-left Basemap selector switches between OpenStreetMap and Esri World Imagery. The 3D terrain toggle works with both. Satellite and terrain are orientation layers, not a local survey DTM or date-matched evidence. World Imagery attribution: Esri, Vantor, Earthstar Geographics and the GIS User Community. Service metadata: https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer

The regional Hebron topic embeds the original public ArcGIS Experience directly in the left map panel using an iframe, with English controls (locale=en-gb). Its original swipe, layers and map controls are retained. The embedding does not synchronize its internal camera or controls with MapLibre. Story map / ArcGIS swipe switches views, and Expand map provides more room. The original app can also be opened separately. No ArcGIS account or API key is stored here.

Five regional slides cover the AOI, Sentinel-2 MSAVI2 vegetation decline, Dynamic World built-up probability changes, overlap and limitations. The statistical comparison is June–September 2020–2022 versus June–September 2026. Reported detections: vegetation loss 457.23 ha (4.96% of baseline vegetation), built-up expansion 418.91 ha (2.71% of baseline built-up), reduction 7.47 ha (0.05% of baseline built-up). The reported 11.89 ha overlap is included in both categories, not an additional area or proof of causation. The app's 2020 imagery layer label is distinguished from the statistical multi-year baseline.

Regional source documents: docs/findings/hebron_landcover_results.md, docs/methodology/hebron_vegetation_change.md, docs/methodology/hebron_builtup_change.md and results/hebron_landcover_change/statistics/hebron_change_summary.csv in the original analysis repository. Results remain preliminary and not independently validated.

## Wadi Sa’ir: sources and scope

Five slides cover Rocío López’s 2021–2023 tree-cover analysis: place, method, results, detailed change map and limitations. The W marker uses the approximate centre recorded in README_ORTHOPHOTO_ANALYSIS_WADI_SAIR.md: 35.180432 E, 31.598383 N. No classification boundary or georeferenced change overlay is inferred.

Sources are pinned to analysis commit cddb439bc68c6d3392ce99f4d3e9834a57976661. The presentation is presentation slides/GeoHum_Action_Hebron_Optical_Analysis.pdf, pages 16–21. A local copy was matched exactly to the repository blob SHA e27ecbcabdb0c20b4d234d29c3e21cea81e67bf5 before use. Original slides 19 and 20 are rendered as figures and embedded in index.html; the figures link to the source presentation. Third-party imagery retains its original attribution and rights.

The README documents a 1 km square imagery window and a separate classification ROI; presentation page 17 reports a 1.27 km² custom AOI. Their relationship is unresolved. Consequently the story reports the presentation’s 0.41 ha gain and 0.24 ha loss, plus the arithmetic +0.17 ha difference, without inventing an AOI percentage or a matching polygon. Independent Random Forest models, manual year-specific training samples, approximately 4 m² SLIC objects and four classes are documented. The introductory building-model reference in the README conflicts with its own method table and the presentation; it is not used as the Wadi method.

The presentation’s other analyses include different processing versions (including Khirbet values that differ from the final notebook results). Those statistics have not replaced the existing source-consistent topics. Wadi results are classified tree-cover change, not verified olive-tree planting/removal. Seasonality, illumination, crown growth, alignment and classification consistency require review. No independent accuracy assessment is documented.
