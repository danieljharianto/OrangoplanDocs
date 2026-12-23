# Column Add

![Column Add](../assets/Utility/U_Add Column.png){ width="40" }

Column Add adds new columns to the right of a table, for example a calculated FAR column next to the plot data.

## How It Works

The rows are matched **in order**: the first branch of the new data is added to the first row of the table, the second to the second, and so on. When the new data has fewer rows, the remaining rows get empty values. The new headers are added after the existing ones.

!!! warning "Keep the rows in the same order and structure"
    Rows are matched by order, not by an ID. If the base table has its header row in the first branch (as after CSV Import), give the new data a header row in its first branch too, so the data rows stay aligned.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Base Headers | Bh | Column names of the table. |
| Base Data Tree | Bd | The table, one branch per row. |
| New Headers | Nh | Names of the new columns. |
| New Data Tree | Nd | Values of the new columns, one branch per row. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Updated Headers | Uh | All column names. A name that appears twice is kept once. |
| Updated Data Tree | Ud | The table with the new columns, one branch per row. |
