---
title: Table
---

# ![](../assets/Section/Table.png){ .op-title-icon }Table

The Table components read, edit and write tables: CSV and Excel files for numbers and text, and GeoJSON files for GIS data with geometry.

## How a Table Looks in Grasshopper

All table components use the same layout, so they can be connected to each other:

- **Headers**: one list with the column names.
- **Data**: a tree with **one branch per row**. Item 0 of a branch is the first column, item 1 the second, and so on.

After [CSV Import](CSV_Import.md) and [XLS Import](XLS_Import.md), the first branch {0} of Data holds the header row itself, and the data rows follow from {1}. [Table Preview](Table_Preview.md), [CSV Export](CSV_Export.md) and [XLS Export](XLS_Export.md) recognise this first row and do not show or write it twice.

!!! info "Relative file paths"
    A file path such as `Sample_ROW.csv` or `data\site.geojson` is read next to the saved .gh file. A definition can then be zipped together with its data and opened anywhere. Save the .gh file first, otherwise a relative path cannot be found.

| Component | What it does |
|---|---|
| ![CSV Import](../assets/Utility/U_Import_CSV.png){ width="28" } [CSV Import](CSV_Import.md) | Reads a CSV file. |
| ![CSV Export](../assets/Utility/U_Export_CSV.png){ width="28" } [CSV Export](CSV_Export.md) | Writes a CSV file. |
| ![XLS Import](../assets/Utility/U_Import_XLS.png){ width="28" } [XLS Import](XLS_Import.md) | Reads the first sheet of an Excel file. |
| ![XLS Export](../assets/Utility/U_Export_XLS.png){ width="28" } [XLS Export](XLS_Export.md) | Writes an Excel file. |
| ![GeoJSON Import](../assets/Utility/U_Import_GeoJSON.png){ width="28" } [GeoJSON Import](GeoJSON_Import.md) | Reads GIS geometry and its attributes. |
| ![GeoJSON Export](../assets/Utility/U_Export_GeoJSON.png){ width="28" } [GeoJSON Export](GeoJSON_Export.md) | Writes geometry and attributes to GeoJSON. |
| ![Table Preview](../assets/Utility/U_Table_Preview.png){ width="28" } [Table Preview](Table_Preview.md) | Shows a table as aligned text. |
| ![Column Add](../assets/Utility/U_Add Column.png){ width="28" } [Column Add](Column_Add.md) | Adds columns to a table. |
| ![Column Remove](../assets/Utility/U_Remove Column.png){ width="28" } [Column Remove](Column_Remove.md) | Removes columns from a table. |
| ![Pivot by Header](../assets/Utility/U_Pivot_by_Header.png){ width="28" } [Pivot by Header](Pivot_by_Header.md) | Groups the values of one column by the values of another. |
| ![Interval Classifier](../assets/Utility/U_Interval Classifier.png){ width="28" } [Interval Classifier](Interval_Classifier.md) | Divides a range of numbers into equal classes. |
