# Review of the group project archive

Reviewed 7 December 2026. Source: `GEOHUM_Westbank_GeoData.zip`, 151,959,100 bytes; SHA-256 `c51ee7e3400d2f3cdafbddedde7020b9d8ac901788ae4f898f8ba91dc38a8635`.

The archive was inspected locally, including the contents of its nested ZIPs and ArcGIS packages. Notebook code and saved results were read; authentication, downloads and analysis cells were not executed. The original archive is not republished here. Display derivatives and selected aggregate results are embedded in the story. The optical repository still points to commit `cddb439bc68c6d3392ce99f4d3e9834a57976661` when checked.

## What was reviewed and used

| Group | Supplied material reviewed | Additions |
|---|---|---|
| Context | 23-slide `GeoHUM_Context_Group_Hackathon.pptx`, seven geodatabase layers, map package and its shapefile/metadata contents | Native administrative, Palestinian locality and settlement/outpost reference polygons; category-count reconciliation and geographic-scope explanation |
| Existing Products | 17-page presentation, `hebron_settlement_population_v4.py`, both Excel workbooks and all worksheets, TSV exports, M1–M8 maps, focus points, VIIRS raster, project package, 22 quarterly population rasters, notebook links | Three WSF slides, original M1 figure, source-table population comparison, native 2020 Q2 and 2025 Q3 Populace overlays, native VIIRS sign-of-change overlay, buffer/period distinctions |
| SAR | 18-page presentation; all 43 notebook cells, saved text/tables and report figures | Detailed methods, geometry correction, noise comparison, tier reconciliation, inconclusive OCHA test and original R2/R4/R5 figures; documented notebook extent |
| Optical | Organisation note and shortcuts to the existing repository/presentation; repository HEAD checked | Existing optical topics retained. This archive supplies no additional optical raster exports, crop method or validation |

Package data were distinguished from rendered maps. The OCHA displacement TIFF is a 4,967 × 7,022 RGB map image, not a structured incident dataset. The ArcGIS package contains a 76 × 70 single-band VIIRS difference grid; it matches the standalone VIIRS grid at all 3,299 jointly valid cells. The useful reference data are polygons, not classified change footprints. The context road/building layers are contextual inventories, not the SAR tested footprint set.

## Context: a change in categories is not a time trend

Source: `Context/Vector/hackathlon.gdb`, layer `outposts_Settlements_`.

| Type field | Feature count |
|---|---:|
| Settlement | 26 |
| Outpost | 27 |
| Farm | 24 |
| Industrial Area | 4 |
| Tourism | 1 |

The 82 features have 82 distinct English names. The presentation's 53 and 77 figures are explained by excluding or including farms; all categories produce 82. The implied 57.1% growth from 53 to 77 is not demonstrated by this single snapshot. A dated inventory with unchanged classification rules is needed for a temporal claim. No new temporal growth percentage is published.

Other inspected layers contain 309 Palestinian locality polygons, 47 settlement-jurisdiction features, 15,469 contextual building features, 17,925 road features, 12 focus points and one administrative boundary. Feature counts do not establish completeness, inhabitants or ownership. Only the relevant reference polygons were added; jurisdiction boundaries were not conflated with built-up footprints. Personal editor fields, historical population columns and unneeded attributes were excluded from web derivatives.

The administrative boundary metadata is dated 19 October 2023 and gives 996.63235879 km². The project GeoJSON footprint is about 674.05 km² and the alternative KMZ outline about 686.43 km². They are different geographies. Use a common geography before comparing totals.

## Existing products: definitions, dates and units

Sources: `hebron_results_summarized.xlsx` (especially Methods, Zones, Source log and Validation plan), `hebron_raw_tables.xlsx`, the marimo Python source and M1.

- WSF Tracker uses first-detection half-year indices. Baseline is indices 1–8 (detected by 1 January 2020); new is 9–20 (later detections through 1 January 2026), grouped as 2020–2025. These are not construction dates, and the product cannot measure removal.
- The request footprint reports 858.2 ha of additions against 7,784.7 ha baseline, approximately 11%. The other KMZ extent gives 777.8 ha. Do not mix those totals or compare them directly with the Sentinel-2 persistence or Dynamic World results.
- Reported sub-AOI additions are 228.0 ha for Dura–Qilqis–Yatta, 30.6 ha for Beit Ummar and 1.2 ha for Masafer Yatta. The latter's 18.6% comes from unrounded source data and a small 6.6 ha baseline. The display map is generalised; the tables use native pixels.
- The WSF/population catchments have 1,500 m radius. The VIIRS/IHME chart presentation describes 100 m buffers. Seven WSF catchments cross sub-AOI edges. None of those buffers should be silently substituted for another.
- The standalone focus GeoJSON puts At Tabban at the same coordinate as Ad Deirat Street (apart from floating-point precision). The marimo script instead uses At Tabban near 35.16666954, 31.3834380. The differing point sets were not silently merged into a new hotspot layer. Confirm the authoritative geocoding before a linked dashboard.
- The source tables use WorldPop Global2 R2025A, annual 2020/2025, and Populace 2020 Q2/2025 Q3. The 22 supplied GeoTIFFs actually begin at 2020 Q2; there is no 2020 Q1 TIFF. The presentation's Q1 label is not used.
- The two population TIFF hashes begin `6f7ed6f1c094` and `863814a03167`, matching the workbook Source log. Their native grid is 40 m, ESRI:54034. The script explicitly uses people per cell; the presentation's term density is not interchangeable. The display follows the script's count interpretation and keeps it visible in the legend. Producer release/unit metadata remains necessary for further quantitative use.
- Population overlays are clipped to the project footprint and warped with nearest-neighbour sampling for display. Colours refer to counts per original 40 m cell, with shared breaks of 1, 5 and 20 people. Do not sum web display pixels. Zero and missing areas are transparent and do not establish absence of residents.
- The population source workbook contains formula cells without cached results. The story uses explicit raw/summarised values, not empty formula caches. The regional and hotspot values are model outputs, not census observations.
- The VIIRS map is labelled 2020–2025. The separate monthly chart extends to September 2026. The raster display only distinguishes positive, negative and zero source values; no magnitude, area, population or trend is inferred from its colours. Exact product, masks, compositing/difference formula and unit metadata remain needed.

The WSF validation plan describes 210 points, but the supplied workbook explicitly says review is unfinished. Sample coordinates and completed review results are absent. The 40 Masafer Yatta new-class points would cluster within only 143 mapped pixels. No accuracy percentage is asserted. The workbook sentence that the not-built class exceeds 99% in every sub-AOI is inconsistent with its own area table; do not repeat it for all three sub-AOIs. Data-quality/FAIR scorecards are self-assessments; their context and conformance sections remain incomplete. The described FAIR datapackage, schemas and DOI deposit are not included.

## SAR: what the saved run actually supports

Source: `SAR-EO/hebron_demolition_vs_construction_final.ipynb`, especially final configuration, cells 19, 25, 27, 31, 33–38 and 42, compared with the group presentation. Early notebook markdown describes earlier variants; the final configuration and saved run are used.

- Descending track D094, VV/VH; 70 June–October dates in 2020–2026. The configured BBOX is 35.04–35.18° E, 31.48–31.60° N. This is plotted as a documented study extent, not inferred candidate geometry or a claim that every location inside is tested. Masafer Yatta is outside.
- 43,525 building footprints tested; 415 brightening and 116 darkening candidates. Tiers 1–3 contain 8 + 51 + 29 = 88; tier 4 contains 28 and is omitted from the presentation map. The two darkening totals describe different selections.
- Final step threshold |t| = 8.56. Whole-season shuffles predict approximately 73 brightening and 60 darkening signals, giving aggregate excesses of 342 and 56. Those are not independently verified construction/demolition totals and do not identify which candidates are real.
- The 39% / 81% / 98% injection-detection rates for 3/4/6 dB use comparison threshold 7.18. They must not be presented as the final run's measured accuracy at threshold 8.56. An injection experiment is not real-building validation.
- The OCHA test finds 16 matches against 16.8 by chance (enrichment 0.96, p = 0.5955), and seven incidents with a candidate against 7.7 by chance. There is no above-chance validation here. Community positions and dates cannot confirm individual buildings; geocoding is incomplete.
- Quiet-period evaluation was not configured; building-level reference validation was skipped. The darkening-to-demolition rule is unvalidated in Hebron. Neighbour effects, one viewing direction, small structures, season-level dates and residual 2022 geometry effects remain limitations.
- Twelve 2026 SLC coherence pairs provide limited evidence: the saved output has two candidates with no coherence support and 114 without applicable support. It does not validate earlier candidates.
- The notebook also prints 4,364 off-footprint construction candidates. Its final report explicitly excludes this noisy detector; that number is not added as a substantive finding.

The original R2, R4 and R5 figures were decoded from saved notebook output; no new model run or digitisation of candidate positions was performed. The notebook refers to `hebron_tools.py`, modified pygeofetch modules, `demolition_candidates_ranked.csv`, `hebron_candidates_v6.gpkg`, KML, five GeoTIFFs and report tables that are not present in the archive. Figures do not substitute for those data.

## Definitely still missing

1. **Independent validation:** labelled gain/loss and unchanged cases for optical, SAR, crop and WSF outputs; reference dates, reviewer protocol and class-specific uncertainty. WSF review is unfinished and SAR building validation was skipped.
2. **Actual SAR spatial outputs and reproducibility support:** ranked candidates, tested footprints, candidate GeoPackage/CSV, helper module, exact modified dependencies and environment. The contextual building layer is not a replacement.
3. **Historical optical map exports:** aligned Khirbet masks/changes, Fawwar v2 gains/losses and Wadi classes/changes with valid-data masks. Wadi's exact classification ROI is unresolved.
4. **Crop methodology and validation:** training samples, acquisitions, classifier, zero/NoData definition and exact loss rule including crop-to-crop switches. Class labels and the three rasters are available.
5. **Machine-readable night-light time series and processing:** monthly CSVs, masks, extraction polygons, product/version, radiance units and annual-difference formula. A raster and chart are now available; these remaining inputs are not.
6. **WorldPop grids and population release documentation:** the WorldPop TIFFs used by the tables, producer unit/version metadata, common extraction geometries and independent local/census reference counts. Populace quarterly rasters and group summaries are now available.
7. **Structured displacement/event evidence:** dated event table, source links, geometry/uncertainty and deduplication rules. The OCHA RGB map is insufficient.
8. **Source-consistent spatial joins and totals:** exact 2026 expansion parcels/category exports, buffer overlap priorities, unrounded totals and reconciliation of 418.5 versus 418.91 ha; an authoritative focus-point set and common geography/period. The two vegetation-run versions also remain unresolved.
9. **WSF source export and completed provenance package:** clipped first-detection raster/GeoPackage, validation sample/review, the described datapackage with confirmed derived-data licensing. Script, tables and maps are available; these files were not delivered.

## Recommended next improvements

- Build one candidate-review view with aligned dated before/after images, candidate ID, source, confidence and a recorded review decision. This would add more evidential value than further unvalidated headline totals.
- Add common AOI/date selectors and per-topic layer controls or opacity sliders. Keep WSF first detection, Dynamic World threshold change, optical masks and SAR responses as separate quantities.
- Replace the monthly-chart preview with source CSV-driven plots. Add a quarter selector for the 22 Populace rasters only after unit/release metadata is confirmed. Compare people per cell and radiance using their actual spatial supports.
- Publish a concise cross-source synthesis for a few shared, validated locations. Explain agreement, disagreement and non-coverage without treating one model as independent ground truth for another.
- Finish data-quality context/conformance scoring with the partner group; provide a common metadata record, exact dates, source licences, credits and a stable version/DOI for a complete deliverable.
- Split the current single-file bundle into cacheable assets or tiles as it grows, and test mobile map height, legend space, keyboard controls, loading failures and embedded-app availability. The current native layers already preserve all AOI outlines and legends; the small AOI inset was removed at the user's request.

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

Narrative now uses map/graph/analysis wording and first-person project language. Source credits remain. The older StoryMap's different WSF totals, earlier-run population correlation, category-based outpost growth claim and different vegetation-run totals were not merged into current results. The Ashley/Luyao credit variant remains among unresolved attribution details.
