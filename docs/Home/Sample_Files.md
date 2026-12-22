# Sample Files

The sample pack has ready-to-run Grasshopper definitions that cover every OrangoPlan sub-tab. Each file has the same structure: the OrangoPlan header at the top left, then numbered steps (**1.**, **1A.**, **2.** …) written on the canvas, each inside its own group. Notes such as *Please input file* point to the file a step needs.

[Download Sample Pack](https://github.com/danieljharianto/OrangoplanDocs/releases/latest){ .md-button .md-button--primary }

!!! note "Before you open a sample"

    1. Install OrangoPlan and restart Rhino (see [Getting Started](Getting_Started.md)).
    2. Unzip the whole pack into **one folder**. File paths in the samples (`.csv`, `.geojson`) are relative to the `.gh` file, and the imports run as soon as the file opens.
    3. Open `Tutorial_File.3dm` in Rhino **first**, then open the `.gh` file in Grasshopper.
    4. Set the model units to **meters**. All widths, radii and distance limits in the samples are in meters.

## What's in the pack

| File | Purpose |
|---|---|
| `Tutorial_File.3dm` | Base model of a 1 × 1 km area of Back Bay, Boston (meters). Layers: `Crv_Road_Structure` (road centerlines by ROW: ROW_36, ROW_24, ROW_18, ROW_12, ROW_8), `Crv_Plot_Design::Crv_Plot` (parcels, `PlotID` user text), `Crv_Calculation_Boundary` (study area), `Crv_Building` (footprints by use: Office, Mix, Housing, Commercial, Amenity, with `Type`, `Floor` and `Function` user text) and `Brep_Building` (surrounding context massing) |
| `Sample_ROW.csv` | Right-of-way table: ROW, sidewalk, setback, island, drainage, green widths per road class |
| `Sample_Road_Sections.csv` | Lane-by-lane road section setup per road class, used by **Road Section** and **Section to Plan** |
| `Sample_Plot Intensity.csv` | Footprint, BCR, GFA and FAR per plot, used for the data-handling examples |
| `Sample_Destination_Weights.csv` | Weight per building-use layer, used by **Reach Weight Sum** and **Reach IDWM** |
| `Sample_Site.geojson` | Back Bay parcels between 1,500 and 20,000 m² as GeoJSON (WGS84 longitude/latitude), used by **GEOJSON Import** in 08 |
| `01_Tutorial File_Urban Generator.gh` … `08_Tutorial File_GIS Data Exchange.gh` | The workflows described below |

!!! info "Model data"
    The base model and `Sample_Site.geojson` are built from the City of Boston open data (Boston Street Segments, MassDOT Road Inventory, Boston Buildings and Parcels), published under the [Open Data Commons PDDL](https://opendatacommons.org/licenses/pddl/). Road widths are rounded to the nearest ROW class, and building use and floor count are derived from the assessing records, so the model is a teaching dataset and not a survey.

## Workflows

### 01 · Urban Generator

From road centerlines to a 3D massing model in one definition.

- **Flow:** Reference by Layer → CSV Import (`Sample_ROW.csv`) → Pivot by Header → Road Offset → Road Chamfer / Road Fillet → Extract Parcel → Centroid → Extrude Building → Calculate Parcel
- **Try:** switch the corner option between chamfer and fillet, change the ROW widths in the CSV and re-run, or change floor counts.
- **Outputs:** road surface, parcels, building massing, and BCR / GFA / FAR per parcel.

### 02 · Plot Analysis

Read plot data stored on Rhino objects and show it as charts in the viewport.

- **Flow:** Reference by Layer → Extract Object Attributes → Centroid → Extrude Building → Custom Foreground Bar + Custom Viewport Pie
- **Try:** edit an object's user text in Rhino (`SetUserText`) and watch the bar and pie charts update.

### 03 · Data Import / Export

A round trip between the Rhino model and spreadsheets.

- **Flow:** Reference by Layer → Calculate Parcel → Column Add / Column Remove → Table Preview → CSV Export / XLS Export → Edit Object Attributes
- **Try:** export the parcel table, change values in Excel, then import it back with XLS Import.

### 04 · Urban Analysis

Geometric and network analysis on the generated district.

- **Flow:** Convex Hull (development footprint) · Service Catchment (coverage within a walking radius) · Shortest Path (route between two points)
- **Try:** drag the **Service Catchment** radius slider (150 m in the file), or move the origin point in Rhino.

### 05 · Data Handling

Filter and classify data before visualizing it.

- **Flow:** Reference by Layer → Extract Object Attributes → Match List Text / Match List Geometry → Interval Classifier
- **Try:** change the mask list to isolate one land-use type, or change the number of interval segments.

### 06 · Road Section { #06-road-section }

Draw a cross-section for every road class from one table, export it, and apply it to the road plan of the model.

- **Flow:** CSV Import (`Sample_Road_Sections.csv`) → Table Preview → Pivot by Header (one per column, keyed on `Type`) → Road Section, one section per CSV row, stacked using the new **Origin** input
- **Export:** Road Section → *Section Headers* and *Section Data* → CSV Export (`Export_Road_Sections.csv`). Every section is written as one row with the same columns as the input CSV, so a section drawn here can be saved and read again by CSV Import.
- **Road plan:** Reference by Layer (`Crv_Road_Structure`, sublayers on) → **Section to Plan**, which takes the road type from each `ROW_xx` layer name and the widths from Road Section, and draws ROW, curb, carriageway, lane and island lines on the Back Bay model with rounded junction corners.
- **Try:** change a width in the CSV (or a value in step 3) and the sections, the exported table and the road plan update together. Drag **Corner Radius** for tighter or wider junction corners, or **Spacing** to change the gap between the section drawings.

### 07 · Accessibility Analysis

Measure how much each plot can reach along the street network.

- **Flow:** Reference by Layer (roads, plots, buildings) → road network split at intersections → Centroid (plots = origins, buildings = destinations) → CSV Import (`Sample_Destination_Weights.csv`) + Pivot by Header (weight per building layer) → Reach Count / Reach Weight Sum / Reach IDWM → Interval Classifier → coloured plots and legend
- **Try:** drag **Distance (m)** from 100 to 1500 m, switch **Metric** (0 = Count, 1 = Weight Sum, 2 = IDWM), or raise **Alpha** so far destinations count less.

### 08 · GIS Data Exchange

Bring in GIS data, subdivide it, and send it back with attributes.

- **Flow:** GEOJSON Import (`Sample_Site.geojson`) → Recursive Split (block subdivision) → Centroid (area per sub-parcel) → GEOJSON Export (`Export_08.geojson`, with an `area_m2` property) and Bake with Attributes (`Area_m2` user text)
- **Try:** drag **Fraction** to move the split line, raise **Iterations** for smaller sub-parcels, then open the exported `.geojson` in QGIS.

## Component coverage

Where each component appears in the samples.

| Sub-tab | Components | Samples |
|---|---|---|
| Analysis | Centroid, Convex Hull, Service Catchment, Shortest Path | 01, 02, 04, 07, 08 |
| Analysis | Reach Count, Reach Weight Sum, Reach IDWM | 07 |
| Design | Road Offset, Road Chamfer, Road Fillet, Extract Parcel, Calculate Parcel, Extrude Building | 01, 03 |
| Design | Road Section | 06 |
| Design | Section to Plan | 06 |
| Design | Recursive Split | 08 |
| Design | Custom Foreground Bar, Custom Viewport Pie | 02 |
| Utility | Reference by Layer, Extract / Edit Object Attributes | 01, 02, 03, 05 |
| Utility | Match List Text, Match List Geometry | 05 |
| Utility | Bake with Attributes | 08 |
| Table | CSV Import / Export, XLS Export, Table Preview, Column Add / Remove, Pivot by Header | 01, 03, 06, 07 |
| Table | XLS Import | 03 |
| Table | Interval Classifier | 05, 07 |
| Table | GEOJSON Import / Export | 08 |

!!! tip "Troubleshooting"

    - **Components show red or missing:** OrangoPlan is not loaded. Check `_PackageManager` and restart Rhino.
    - **Reach or network results are all 0:** the network curves have small gaps. Join or extend them, or raise **Snap Tolerance** on Reach Count.
    - **CSV Import is empty:** the file path is broken. Keep the `.csv` files in the same folder as the `.gh` file, and save a new definition before using relative paths.
