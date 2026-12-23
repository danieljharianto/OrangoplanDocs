# Road Offset

![Road Offset](../assets/Design/D_Offset_Road.png){ width="40" }

Road Offset turns road centrelines into road outlines. Each centreline gets its own width, and all roads are merged into one outline of the whole road area.

## How It Works

Every centreline is offset by half its width to both sides, with sharp corners. The two offsets are joined into a closed outline of that road. All road outlines are then merged (boolean union) into the outline of the whole road area.

Widths are matched to curves branch by branch. If a branch has fewer widths than curves, the widths are repeated in order. A branch without any width is skipped, with a warning.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Curves | Crv | Road centrelines. |
| Widths | Wd | Total width of each road (right-of-way), in the same order as the curves. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Union Result | U | Outline of the whole road area. |
| Offset Curves | O | Closed outline of each road. |
| Widths | Wd | Width of each outline in **O**, in the same order. Connect it to Road Chamfer or Road Fillet together with **O**. |
