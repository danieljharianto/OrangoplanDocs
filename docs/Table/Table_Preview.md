# Table Preview

![Table Preview](../assets/Utility/U_Table_Preview.png){ width="40" }

Table Preview shows a table as text with aligned columns, so it can be read in a Grasshopper panel.

## How It Works

Every column is as wide as its longest value, plus two spaces. The headers come first, then a line, then one line per row. If the first branch of Data is the same as the headers (as after an import), it is not shown twice.

Connect the output to a **Panel** and set the panel's font to a monospaced one, so the columns line up.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Headers | Head | Column names. |
| Data Tree | Data | One branch per row. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Formatted Preview | Prev | The table as aligned text. |
