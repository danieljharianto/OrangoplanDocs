# XLS Import

![XLS Import](../assets/Utility/U_Import_XLS.png){ width="40" }

XLS Import reads the first sheet of an Excel file into a table, in the same layout as [CSV Import](CSV_Import.md).

## How It Works

The first row of the sheet gives the headers. Like CSV Import, the header row is also the first branch {0} of Data, and the data rows follow. Every cell is read as text. Only the first sheet is read.

Press **Import** to read the file again after it has changed.

## Inputs

| Name | Nick | Description |
|---|---|---|
| File Path | File | Path to the Excel file. A relative path is read next to the saved .gh file. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Headers | Head | Column names (the first row). |
| Data Tree | Data | One branch per row, starting with the header row in {0}. |
