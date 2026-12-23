# Convex Hull

![Convex Hull](../assets/Analysis/A_Convex_Hull.png){ width="40" }

Convex Hull draws the smallest convex outline that wraps around all input curves, like a rubber band stretched around them. Use it to read the overall footprint or extent of a group of buildings or plots.

## How It Works

The component collects the corner points of every input curve; smooth curves are sampled at 64 points. All points of the list are wrapped together into **one** outline, measured in plan (X and Y). To get one hull per group, give each group its own branch in the data tree.

At least three distinct points are needed; otherwise the component shows a warning and gives no result.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Curves | C | Curves to wrap. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Convex Hull Points | Pts | Corner points of the outline, in order. The first point is repeated at the end. |
| Convex Hull | Hull | The outline as a closed polyline. |
| Area | A | Area enclosed by the outline. |
