# CSV Import

![CSV Import](../assets/Utility/U_Import_CSV.png){ width="40" }

CSV Import reads a CSV file into a table: a list of column names and a tree with one branch per row.

## How It Works

The file is read row by row. A value in double quotes may contain commas, quotes (written twice, `""`) and line breaks; it is read as one value. The first row gives the headers, and is also kept as the first branch {0} of Data (see [How a Table Looks](index.md#how-a-table-looks-in-grasshopper)).

Press **Import** to read the file again after it has changed.

## Inputs

| Name | Nick | Description |
|---|---|---|
| File Path | File | Path to the .csv file. A relative path is read next to the saved .gh file. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Headers | Head | Column names (the first row). |
| Data Tree | Data | One branch per row, starting with the header row in {0}. |
