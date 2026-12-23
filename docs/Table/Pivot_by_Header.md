# Pivot by Header

![Pivot by Header](../assets/Utility/U_Pivot_by_Header.png){ width="40" }

Pivot by Header groups the values of one column by the values of another. For example: all plot IDs (**Value Column**) grouped per land use (**Pivot Column**).

## How It Works

The first branch of Data is read as the header row, to find the two columns by name. Every row is then placed in the group of its pivot value. The result has one branch per pivot value, in the order in which the values first appear.

- **Remove Header**: when True, the header row itself is not grouped. Set it to True for data from [CSV Import](CSV_Import.md) or [XLS Import](XLS_Import.md).
- **Remove Duplicates**: when True, a value appears only once in its group.

If one of the column names is not in the header row, the component shows an error.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Data | Data | The table, one branch per row, with the header row in the first branch. |
| Pivot Column | Pivot | Name of the column to group by. |
| Value Column | Val | Name of the column whose values are collected. |
| Remove Header | Head | Leave out the header row. Default False. |
| Remove Duplicates | Dups | Keep each value once per group. Default False. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Grouped Data | Group | One branch per pivot value, holding its values. |
