# Shortest Path

![Shortest Path](../assets/Analysis/A_Shortest_Path.png){ width="40" }

Shortest Path finds the shortest route between a start point and an end point along a network of curves, and gives its length.

## How It Works

The network curves are read as links between junctions, as described in [Network Setup](Network_Curves.md). The start and end points are moved onto the nearest curve. The shortest route between them is then found with Dijkstra's algorithm (Dijkstra, 1959).

!!! info "Drawn straight, measured along the street"
    The route curve connects the junctions with straight lines, so a curved street is drawn as a straight segment. The length in **L** is still measured along the real curves.

If the two points are on parts of the network that do not connect, there is no route: the component shows a warning and gives no curve.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Start Point | S | Where the route starts. |
| End Point | E | Where the route ends. |
| Network Curves | C | The street network, split at every junction. |
| Snap Tolerance | T | Optional. Curve ends closer than this are treated as one junction. -1 (default) uses the Rhino document tolerance. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Shortest Path Curves | C | The route as a polyline through the junctions it passes. |
| Path Lengths | L | Length of the route along the network. |
