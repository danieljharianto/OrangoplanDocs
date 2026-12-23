# Foreground Bar

![Foreground Bar](../assets/Design/D_Custom_Foreground_Bar.png){ width="40" }

Foreground Bar draws a horizontal bar chart on top of the active Rhino viewport, for example GFA per building function. It stays in place on the screen while you orbit the model.

## How It Works

Each label gets one bar. The largest value gets the full **Max Width**; the others are drawn in proportion, starting from zero. Next to each bar, the value and its share of the total are written. The total is written below the last bar.

**Position** is measured in screen pixels from the top-left corner of the viewport. The chart is drawn only in the active viewport.

!!! warning "Same number of labels, values and colours"
    Labels, Values and Color must have the same length. Otherwise nothing is drawn and the component shows an error.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Position | Pos | Top-left corner of the chart, in pixels. Default (50, 50). |
| Labels | Labels | Name of each bar. |
| Values | Val | Value of each bar. |
| Color | C | Fill colour of each bar. |
| Max Width | Wd | Width of the longest bar, in pixels. Default 300. |

This component has no outputs.
