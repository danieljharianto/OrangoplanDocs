# Centroid

![Centroid](../assets/Analysis/A_Centroid.png){ width="40" }

Centroid gives one point inside each closed curve, together with the area of that curve. Use it to place labels, to turn building footprints into points for the network tools, or to sum areas.

## How It Works

For every closed curve, the component makes a flat surface and measures its area. It then looks for the point that lies **inside the shape and farthest from its edge**. For a simple shape like a rectangle this is the middle. For an L- or U-shaped footprint it is still inside the shape, where the true geometric centre could fall outside it.

If no such point can be found, the geometric centre of the area is used instead.

!!! warning "Open curves are skipped"
    Curves that are not closed get no point and no area, so the output lists become shorter than the input list. Close your curves first if you need the lists to stay in step.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Curves | C | Closed planar curves, for example building footprints or plots. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Centroids | Ct | One point inside each closed curve. |
| Area | A | Area of each closed curve, in model units squared. |
