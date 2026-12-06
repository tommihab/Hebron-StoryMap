# Review of additional Hebron story sources

## Locality and crop additions — 6 December 2026

The public [locality-expansion app](https://zgis.maps.arcgis.com/apps/instant/basic/index.html?appid=6869ab86404c49e99d1428cb2a0c70ec) is now embedded in its own three-slide topic. The supplied 1 km proximity method and rounded results are included. Categories express spatial association, not ownership or builder identity. The rounded sum is 418.5 ha; reconcile it with the separate regional 418.91 ha export before asserting identical coverage. The exact reference releases, patch exports and overlap priorities remain needed.

The [crop folder](https://drive.google.com/drive/folders/10Xge8b3U5q8n7BgHq11QG24jA2X0m28x) supplies three EPSG:4326 GeoTIFFs: 2020, 2026 and loss. Each is 5293 × 3657 pixels with values 0, 1 and 2. Tommi confirmed 1 = olives and 2 = vineyards on 6 December 2026. The supplied DBF has Value and Count fields but no class names. Original GeoTIFFs and SHA-256 metadata are preserved in the editable project. Three transparent, nearest-neighbour Web Mercator PNG overlays are embedded in the published HTML. No new classification, loss calculation or area estimate was performed.

The original joint StoryMap was rechecked for agricultural text. Qualitative context on farming, olives, grapes and grape products is included. Its census figures await primary-table verification; its vegetation-index figures and vineyard photographs are separate evidence. Classification code, observation dates, training/validation, background semantics and the exact loss rule remain missing. The crop overlays show supplied mapped classes, not independently verified uprooting or a cause of change.

## Implementation update

The available night-lights material, two-slide SAR summary, two-slide population comparison and cross-source reading guide have now been added. Both POICA cards include credited picture previews. The recommendations below preserve the review rationale; detailed layers, time series and independent validation remain missing. The current [README](README.md#missing-data-and-sources) lists the required inputs and preferred formats.

Reviewed 6 December 2026. The existing optical topics retain their documented statistics. The two requested POICA reports have been added to the opening Khirbet and Wadi Sa'ir slides as attributed context; no incident-to-pixel match is asserted.

## Sources reviewed

- [Original joint StoryMap](https://storymaps.arcgis.com/stories/6ca38338e4ef4b94b66eec23d6ddc292), including its methods, findings, comparison table and credits.
- [West_Bank_GeoHum_Analysis document](https://docs.google.com/document/d/1ip4EA4dvlKMehlGKXYhq1mT7JiV8bIg4ITJkU3FpU3Q/edit?tab=t.0), read in full.
- [hebron_lulc_timeseries.ipynb](https://colab.research.google.com/drive/1Ux05qu2jTJUxtIXInMCYniJkdU1bgaQo?usp=sharing), code and saved outputs reviewed without running or changing it.
- [Monthly night-time radiance chart](https://drive.google.com/file/d/1Wsp8gZOx2STh2PgGItqEd1CqjcytMs-c/view), inspected visually. This is a PNG, not a document or dataset.
- [Al-Fakhit report](https://poica.org/2022/01/the-occupation-demolishes-residential-and-agricultural-facilities-in-the-village-of-al-fakhit-in-masafer-yatta-south-of-hebron/) and [Wadi Sa'ir report](https://poica.org/2022/08/the-occupation-uproots-olive-trees-to-expand-a-military-point/), both prepared by the Land Research Center and published on POICA.

## Recommended additions

| Priority | Topic | What is ready to use | What to check before publication |
|---|---|---|---|
| 1 | Night lights: light is not a population count | Original StoryMap narrative, supporting document and supplied monthly-radiance chart. A short sequence can explain the signal, compare focus places and show why brighter nights do not establish population growth or an absence of displacement. | Obtain the underlying series and precise VIIRS processing, units, spatial summaries and date range. The supplied chart spans 2020–2026 and has twelve panels, including Telem; distinguish it from the document's 2020–2025 net-change map and eleven-place StoryMap overview. Avoid numerical trend estimates read from image pixels. |
| 2 | Sentinel-1 building-change candidates | The joint StoryMap reports 43,525 buildings tested, 415 with lasting brightening and 88 demolition candidates. Explain complementary radar/optical signals and inspect selected candidates. | Obtain SAR method, observation dates, footprint source, candidate layers and tier definitions. The StoryMap says precision is unmeasured and Masafer Yatta is outside the tested area. Candidate labels are not confirmation. |
| 3 | Population estimates and disagreement | The joint StoryMap compares WorldPop with IHME Populace and shows disagreement at small places. A side-by-side chapter could compare totals, local patterns and uncertainty. | Obtain original gridded products/tables, versions, dates, units and population-source metadata for the candidate overlay. Avoid treating estimates or density changes as observed displacement or headcounts. |
| 4 | Existing-product comparison | The supplied notebook harmonises Dynamic World, Esri, WorldCover and MODIS into seven classes; it includes areas, trend tests, transitions and a 2021 agreement check. This can explain why product choice changes the answer. | Use common periods and comparable masks. Its configured outputs cover Dynamic World 2020–2026, Esri 2020–2024, WorldCover 2020/2021 and MODIS land cover 2020–2023. End-to-end changes from different periods cannot be compared directly. |
| 5 | Where evidence agrees | Rebuild a compact cross-source table connecting optical, radar, settlement products, lights and population for shared places. | Align AOIs, place buffers, date windows, change definitions and validation status first. Differences are informative; totals are not interchangeable. |
| 6 | Agricultural livelihoods and context | The document cites the 2021 PCBS agricultural census and discusses permanent crops, field crops and vegetables. This would give the vegetation analysis a clearer human context. | Verify the original census tables and distinguish governorate totals from the smaller project AOI. Retain photo attribution and check reuse rights before copying press photographs. |

## Source consistency issues

1. **Vegetation versions:** the document and joint StoryMap include four-category vegetation results for a 2025–2026 comparison, including 10.33 km² of significant loss. The current GitHub story uses the documented June–September 2026 workflow reporting 457.23 ha. Different periods, masks or processing runs must be reconciled before replacing or combining the figures.
2. **Settlement-product versions:** the joint StoryMap's WSF summary mixes a 2020–2026 sentence with a 2020–2025 chart/caption. Check the original annual outputs before adding a headline growth value. Keep these results separate from the 351 ha Sentinel-2 persistence result.
3. **Proximity is not ownership:** the document assigns expansion patches using existing locality/settlement layers and 1 km proximity buffers. Such categories describe spatial proximity; they cannot establish who built a structure. Validate the dated reference layers, overlap rules and totals before using the reported areas.
4. **Night lights:** the document proposes an OCHA displacement overlay but does not supply that layer here. Treat it as a planned comparison until data, dates and geography are checked.
5. **Context-report dates:** Al-Fakhit reports an event on 12 January 2022; its page displays 5 July 2022. Wadi Sa'ir reports an event on 29 August 2022; its page displays 21 September 2022. URL months are not used as event dates.

## Notes from the supplied notebook

- The annual-area and transition calculations can support a reproducible methods story. The notebook's saved outputs have been reviewed, not independently reproduced.
- The saved 2021 Dynamic World–Esri pixel agreement is 56.7%. This measures agreement between products, not accuracy against ground truth.
- Four to seven annual values provide limited evidence for a long-term trend. The code applies linear regression and an original Mann–Kendall test to series of different lengths; do not present those tests as proof of causation or as comparable significance across all products.
- The Hansen calculation begins with a 2000 canopy threshold of at least 30% and removes subsequent loss. Its saved zero result describes that particular mask, not the absence of trees, olive groves or vegetation in Hebron. The calculation does not add post-2000 tree gains.
- The MODIS VCF calculation thresholds Percent_Tree_Cover at 10% and totals the resulting pixels. Calling this a verified olive-grove area or a complete forest definition would go beyond the calculation. A separate definition and suitability check is needed before inclusion.
- The displayed date `2025-03-65` is not a calendar date. Review the date-format expression and saved-output provenance before using the notebook's availability check.
- Do not run authentication, install cells or Earth Engine jobs merely to display the notebook in the story. Publish exported, attributed results after the relevant checks.

## Credits to preserve

The original joint StoryMap credits Existing Products (Ella Joyce Virayo, Favour Adeola Ajala, Shakthi Sriram Sivakumar, Stefani Stefani), Context (Theodoros Rodovitis, Chathurya Hetti Arachchi, Moses Mwania Mulyungi, Zeyad Zeid), SAR (Alade Ajibola, Samuel Appiah Kubi, Victor Chigozie Moses), and Optical (Luyao Zhang, Rocío López, Axcel Ishimwe, Tommi Haberstock). Add each group's credits with its contribution; resolve the existing Ashley/Luyao name variant before altering current credits.

The remaining priority is to obtain source time series, spatial layers, metadata and validation for the new summaries, then build linked maps and numerical comparisons from those inputs. The supplied night-lights chart is displayed with its source and a period/units caption; it is not used to reconstruct raw monthly values.

## Public Part 2 access and AOI update

On 6 December 2026 the Part 2 Experience ab4d4a9387c14c509fc71211be23ab47 loaded publicly with its map and swipe control. It is now embedded rather than sign-in-only. The regional AOI outlines persist on every MapLibre slide; a separate AOI overview accompanies external apps and figures, whose cameras and layers are independent. The locality section now uses the supplied title, methods and reported results.

## Group archive review — 7 December 2026

The supplied GEOHUM_Westbank_GeoData.zip now fills several earlier gaps: WSF script/tables/maps, SAR notebook/methods/saved figures, Populace quarterly rasters and a native VIIRS difference layer are available. See [GROUP_PROJECT_REVIEW.md](GROUP_PROJECT_REVIEW.md) for the complete review, additions, consistency checks and remaining missing files. Earlier missing-data statements in this historical review are superseded by that document and the current README. The small AOI inset was removed; legends and persistent regional outlines remain.
