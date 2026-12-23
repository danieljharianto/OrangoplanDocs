# Viewport Pie

![Viewport Pie](../assets/Design/D_Custom_Viewport_Pie.png){ width="40" }

Viewport Pie draws a pie chart in the model, for example the share of each building function in the total GFA.

## How It Works

Each value gets a slice in proportion to its share of the total, starting at the right and going counter-clockwise. Each slice is labelled with its name and percentage.

Unlike [Foreground Bar](Foreground_Bar.md), the pie is drawn in model space: **Position** and **Radius** are in model units, and the pie lies flat on the XY plane, so it moves with the model when you orbit.

Labels, Values and Colors must have the same length.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Position | Pos | Centre of the pie, in model coordinates. Default (200, 200, 0). |
| Labels | Labels | Name of each slice. |
| Values | Val | Value of each slice. |
| Colors | C | Colour of each slice. |
| Radius | R | Radius of the pie, in model units. Default 100. |

This component has no outputs.
