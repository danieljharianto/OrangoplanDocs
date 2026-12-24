---
title: Design
---

# ![](../assets/Section/Design.png){ .op-title-icon }Design

The Design components build the plan: streets, plots and buildings. Most of them work as a chain, from road centrelines to a massing you can measure.

A typical order is:

1. **Roads**: turn centrelines into road outlines with [Road Offset](Road_Offset.md), then round or cut the corners with [Road Fillet](Road_Fillet.md) or [Road Chamfer](Road_Chamfer.md). For a detailed plan with sidewalks, curbs and lanes, describe each road type with [Road Section](Road_Section.md) and draw it with [Section to Plan](Section_to_Plan.md).
2. **Plots**: cut the site into plots with [Extract Parcel](Extract_Parcel.md), and subdivide them with [Recursive Split](Recursive_Split.md).
3. **Buildings**: raise footprints into floors with [Extrude Building](Extrude_Building.md), and measure every plot with [Calculate Parcel](Calculate_Parcel.md).
4. **Charts**: show results in the viewport with [Foreground Bar](Foreground_Bar.md) and [Viewport Pie](Viewport_Pie.md).

| Component | What it does |
|---|---|
| ![Road Offset](../assets/Design/D_Offset_Road.png){ width="28" } [Road Offset](Road_Offset.md) | Road outlines from centrelines and widths. |
| ![Road Chamfer](../assets/Design/D_Road_Chamfer.png){ width="28" } [Road Chamfer](Road_Chamfer.md) | Cuts the road corners at junctions with straight lines. |
| ![Road Fillet](../assets/Design/D_Road_Fillet.png){ width="28" } [Road Fillet](Road_Fillet.md) | Rounds the road corners at junctions. |
| ![Road Section](../assets/Design/D_Road_Section.png){ width="28" } [Road Section](Road_Section.md) | Draws a road cross-section and writes it as a table row. |
| ![Section to Plan](../assets/Design/D_Section_To_Plan.png){ width="28" } [Section to Plan](Section_to_Plan.md) | Draws the road plan from a table of road sections. |
| ![Extract Parcel](../assets/Design/D_Extract_Parcel.png){ width="28" } [Extract Parcel](Extract_Parcel.md) | Plots from the site boundary and the road outlines. |
| ![Recursive Split](../assets/Design/D_Custom_Recursive_Split.png){ width="28" } [Recursive Split](Recursive_Split.md) | Subdivides a plot into smaller plots. |
| ![Extrude Building](../assets/Design/D_Extrude_Building.png){ width="28" } [Extrude Building](Extrude_Building.md) | Building volumes, floor by floor. |
| ![Calculate Parcel](../assets/Design/D_Calculate_Parcel.png){ width="28" } [Calculate Parcel](Calculate_Parcel.md) | Footprint, BCR, GFA, FAR and maximum floors per plot. |
| ![Foreground Bar](../assets/Design/D_Custom_Foreground_Bar.png){ width="28" } [Foreground Bar](Foreground_Bar.md) | Bar chart drawn on top of the viewport. |
| ![Viewport Pie](../assets/Design/D_Custom_Viewport_Pie.png){ width="28" } [Viewport Pie](Viewport_Pie.md) | Pie chart drawn in the model. |

!!! tip "Keep road data in a table"
    Road widths and sections can be kept in a CSV file and read with [CSV Import](../Table/CSV_Import.md). You can then test other road designs by editing the table, without changing the Grasshopper definition.
