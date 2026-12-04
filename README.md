# Hebron — A changing landscape

An English-language, place-based interactive story built with JavaScript, MapLibre GL JS, HTML and CSS. A standalone web story, not an ArcGIS StoryMaps item.

## Included

- Map cameras that move as the reader scrolls.
- 3D terrain toggle, overview and free map exploration.
- Khirbet al-Fakheit optical analysis, 2021–2023: original imagery comparisons, building segmentation, change candidates, statistics and limitations.
- Responsive desktop/mobile layout and reduced-motion support.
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