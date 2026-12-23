# Road Fillet

![Road Fillet](../assets/Design/D_Road_Fillet.png){ width="40" }

Road Fillet rounds the corners of the road outline at every junction, so the corners of the blocks become curved.

## How It Works

It works like [Road Chamfer](Road_Chamfer.md): at every crossing of two road outlines, a circle with radius *wider road width × Ratio* marks the corner. The part of the outline inside the circle is replaced by an arc between its ends, and everything is joined again.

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
| Fillet Boundaries | C | The circles where corners were rounded. |
| Join Curves | J | The new corner arcs. |
| Filleted Curves | R | The road outline with rounded corners, as closed curves. |
