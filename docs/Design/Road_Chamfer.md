# Road Chamfer

![Road Chamfer](../assets/Design/D_Road_Chamfer.png){ width="40" }

Road Chamfer cuts the corners of the road outline at every junction with a straight line, so the corners of the blocks become bevelled.

## How It Works

The component looks for every place where two road outlines (from [Road Offset](Road_Offset.md)) cross. At each crossing it draws a circle. Its radius is the wider of the two roads multiplied by **Ratio**. The merged road outline is cut by these circles, the parts inside a circle are replaced by a straight line between their ends, and everything is joined again.

A larger Ratio gives longer cuts.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Union Curve | U | The merged road outline (**U** of Road Offset). |
| Offset Curves | O | The outline of each road (**O** of Road Offset). |
| Widths | Wd | Width of each road outline (**Wd** of Road Offset). |
| Ratio | R | Corner size as a multiple of the road width. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Chamfer Boundaries | C | The circles where corners were cut. |
| Join Curves | J | The new straight corner lines. |
| Chamfered Curves | R | The road outline with cut corners, as closed curves. |
