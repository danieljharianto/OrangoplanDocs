# Tutorial Files

Eight Grasshopper definitions, all running on the same Rhino model. Each one shows a part of Orangoplan with notes on the canvas, step by step.

The model covers the blocks around Madison Square Park in New York, drawn from the city's open data (tax lots, building footprints and street centrelines). Buildings are simple extrusions of their footprints, so floor areas are approximate.

[Download tutorial files (zip, 2.4 MB)](../assets/samples/OrangoPlan_Tutorial_Files.zip){ .md-button .md-button--primary }

## How to Open Them

1. Unzip the folder anywhere. Keep all files together: the definitions read the CSV and GeoJSON files next to them.
2. Open `Tutorial_File.3dm` in Rhino.
3. Start Grasshopper and open one of the `.gh` files.

The files need Orangoplan to be installed (see [Installation](../Getting_Started/Installation.md)).

## The Files

Each file comes with a short video recorded on the tutorial model.

### 01 · Urban Generator

<video class="op-sample-video" width="1820" height="1080" controls muted loop playsinline preload="metadata">
  <source src="../../assets/samples/videos/sample_01.mp4?v=4" type="video/mp4">
</video>

Roads from centrelines and a width table, plots cut from the site, buildings extruded and measured per plot.

*In the video:* the floors of the towers and of the landed buildings are changed with a slider each, and the total GFA follows.

**Components:** [CSV Import](../Table/CSV_Import.md), [Road Offset](../Design/Road_Offset.md), [Road Chamfer](../Design/Road_Chamfer.md), [Road Fillet](../Design/Road_Fillet.md), [Extract Parcel](../Design/Extract_Parcel.md), [Extrude Building](../Design/Extrude_Building.md), [Calculate Parcel](../Design/Calculate_Parcel.md)

### 02 · Plot Analysis

<video class="op-sample-video" width="1820" height="1080" controls muted loop playsinline preload="metadata">
  <source src="../../assets/samples/videos/sample_02.mp4?v=4" type="video/mp4">
</video>

GFA per building function, coloured by function, with a bar chart and a pie chart in the viewport.

*In the video:* every function has its own floor slider. The buildings and the bars in the viewport change together.

**Components:** [Reference by Layer](../Utility/Reference_by_Layer.md), [Extract Object Attributes](../Utility/Extract_Object_Attributes.md), [Extrude Building](../Design/Extrude_Building.md), [Centroid](../Analyse/Centroid.md), [Foreground Bar](../Design/Foreground_Bar.md), [Viewport Pie](../Design/Viewport_Pie.md)

### 03 · Data Import Export

<video class="op-sample-video" width="1820" height="1080" controls muted loop playsinline preload="metadata">
  <source src="../../assets/samples/videos/sample_03.mp4?v=4" type="video/mp4">
</video>

Plot data read from a CSV table, columns added and removed, written to CSV and Excel, and plot IDs written onto the Rhino objects.

*In the video:* the floor sliders are moved, and the GFA and FAR in the table to be exported follow.

**Components:** [CSV Import](../Table/CSV_Import.md), [Column Add](../Table/Column_Add.md), [Column Remove](../Table/Column_Remove.md), [Table Preview](../Table/Table_Preview.md), [CSV Export](../Table/CSV_Export.md), [XLS Export](../Table/XLS_Export.md), [Edit Object Attributes](../Utility/Edit_Object_Attributes.md)

### 04 · Urban Analysis

<video class="op-sample-video" width="1820" height="1080" controls muted loop playsinline preload="metadata">
  <source src="../../assets/samples/videos/sample_04.mp4?v=4" type="video/mp4">
</video>

The model of 03, with street catchment, shortest path and the convex hull of the plots.

*In the video:* the search radius of Service Catchment is moved, and the reached streets and area around three service points grow or shrink. The orange line is the shortest path between two points.

**Components:** [Service Catchment](../Analyse/Service_Catchment.md), [Shortest Path](../Analyse/Shortest_Path.md), [Convex Hull](../Analyse/Convex_Hull.md), [Calculate Parcel](../Design/Calculate_Parcel.md)

### 05 · Data Handling

<video class="op-sample-video" width="1820" height="1080" controls muted loop playsinline preload="metadata">
  <source src="../../assets/samples/videos/sample_05.mp4?v=4" type="video/mp4">
</video>

Buildings filtered by their attributes, and values divided into classes.

*In the video:* the number of classes is changed with a slider. The buildings are coloured by floor class, and the number of buildings in each class is listed.

**Components:** [Extract Object Attributes](../Utility/Extract_Object_Attributes.md), [Match List Text](../Utility/Match_List_Text.md), [Match List Geometry](../Utility/Match_List_Geometry.md), [Interval Classifier](../Table/Interval_Classifier.md)

### 06 · Road Section

<video class="op-sample-video" width="1820" height="1080" controls muted loop playsinline preload="metadata">
  <source src="../../assets/samples/videos/sample_06.mp4?v=4" type="video/mp4">
</video>

Road sections drawn and kept in a CSV table, then drawn in plan on the centrelines of each road type.

*In the video:* sidewalk width, lane width and number of lanes are changed. The sections on the left and the street plan on the right are redrawn together.

**Components:** [Road Section](../Design/Road_Section.md), [CSV Export](../Table/CSV_Export.md), [CSV Import](../Table/CSV_Import.md), [Pivot by Header](../Table/Pivot_by_Header.md), [Section to Plan](../Design/Section_to_Plan.md)

### 07 · Accessibility Analysis

<video class="op-sample-video" width="1820" height="1080" controls muted loop playsinline preload="metadata">
  <source src="../../assets/samples/videos/sample_07.mp4?v=4" type="video/mp4">
</video>

How many shops and amenities can be reached within a walking distance along the streets, and how much of their floor area.

*In the video:* the walking distance is changed, then the selected home (blue). Every plot is coloured by the floor area it can reach: dark red is low, yellow is high. The colours are scaled again for every distance.

**Components:** [Reference by Layer](../Utility/Reference_by_Layer.md), [Centroid](../Analyse/Centroid.md), [Reach Count](../Analyse/Reach_Count.md), [Reach Weight Sum](../Analyse/Reach_Weight_Sum.md), [Interval Classifier](../Table/Interval_Classifier.md)

### 08 · GIS Data Exchange

<video class="op-sample-video" width="1820" height="1080" controls muted loop playsinline preload="metadata">
  <source src="../../assets/samples/videos/sample_08.mp4?v=4" type="video/mp4">
</video>

A site read from GeoJSON, subdivided into plots, exported back to GeoJSON and baked with attributes.

*In the video:* the number of iterations is raised and the cut position (Fraction) is moved. The sub-plots are coloured by size, from purple (smallest) to light green (largest). Some irregular plots are left uncut.

**Components:** [GeoJSON Import](../Table/GeoJSON_Import.md), [Recursive Split](../Design/Recursive_Split.md), [GeoJSON Export](../Table/GeoJSON_Export.md), [Bake with Attributes](../Utility/Bake_with_Attributes.md)

!!! info "Buttons on the components"
    Components that write files or change the Rhino model (CSV Export, XLS Export, GeoJSON Export, Edit Object Attributes, Bake with Attributes) do nothing until you press their button. Opening a tutorial file never changes your model or writes files by itself.
