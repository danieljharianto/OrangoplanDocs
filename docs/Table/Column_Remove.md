# Column Remove

![Column Remove](../assets/Utility/U_Remove Column.png){ width="40" }

Column Remove deletes columns from a table by their names.

## How It Works

Each name in **Header to Remove** is looked up in the headers, and that column is removed from the headers and from every row. A name that is not found gives a warning and is ignored.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Headers | Head | Column names of the table. |
| Data Tree | Data | The table, one branch per row. |
| Header to Remove | Rh | Names of the columns to remove. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Updated Headers | Uh | The remaining column names. |
| Updated Data Tree | Ud | The table without the removed columns. |
