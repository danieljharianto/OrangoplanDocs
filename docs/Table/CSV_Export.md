# CSV Export

![CSV Export](../assets/Utility/U_Export_CSV.png){ width="40" }

CSV Export writes a table to a CSV file, which can be opened in Excel or read back with [CSV Import](CSV_Import.md).

## How It Works

Nothing is written until you press **Export**. The headers are written as the first line, then one line per branch of Data. If the first branch is the same as the headers (as after CSV Import), it is not written twice.

A value holding a comma, a quote or a line break is written in double quotes, so it is read back as one value.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Headers | Head | Column names. If a tree is connected, the first non-empty list is used. |
| Data Tree | Data | One branch per row. |
| File Path | File | Where to write the .csv file. A relative path is written next to the saved .gh file. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Status | Stat | Where the file was written, or why it failed. |
