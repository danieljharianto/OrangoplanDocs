# XLS Export

![XLS Export](../assets/Utility/U_Export_XLS.png){ width="40" }

XLS Export writes a table to an Excel file (.xlsx).

## How It Works

Nothing is written until you press **Export**. The table is written to a sheet called *Export*: the headers in the first row, then one row per branch of Data. If the first branch is the same as the headers (as after an import), it is not written twice. `.xlsx` is added to the file name when it is missing. Values are written as text.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Headers | Head | Column names. |
| Data Tree | Data | One branch per row. |
| File Path | File | Where to write the file. A relative path is written next to the saved .gh file. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Status | Stat | Where the file was written, or why it failed. |
