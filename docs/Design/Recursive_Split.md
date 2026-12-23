# Recursive Split

![Recursive Split](../assets/Design/D_Custom_Recursive_Split.png){ width="40" }

Recursive Split divides a plot into smaller plots by cutting it again and again. Use it to test how a block could be subdivided.

## How It Works

In every iteration, each plot is cut once:

1. Its edges are sorted from longest to shortest.
2. A point is placed on the **longest** edge, at **Fraction** of its length (0.5 is the middle).
3. A straight cut runs from that point to the closest point on the **second-longest** edge.

A cut that would leave a sliver smaller than 2 % of the plot's area is not made; that plot stays whole. Each iteration can double the number of plots, so 5 iterations give up to 32 plots. Iterations are limited to 0–10.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Curve | C | The plot to divide, one closed curve. |
| Fraction | F | Where the cut starts along the longest edge, from 0 to 1. Default 0.5. |
| Iterations | N | How many times every plot is cut. Default 1. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Sorted | Sort | Edges of the input plot, longest first. |
| Splits | S | All cut lines that were made. |
| Boundaries | B | The resulting plots, as closed curves. |
