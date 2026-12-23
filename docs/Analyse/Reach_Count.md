# Reach Count

![Reach Count](../assets/Analysis/A_Reach_Count.png){ width="40" }

Reach Count counts how many destinations each origin can reach within a distance measured **along the street network**. For example: from every home, how many shops are within a 600 m walk?

It follows the Reach measure of the Urban Network Analysis (UNA) approach of the MIT City Form Lab (Sevtsuk & Mekonnen, 2012; Sevtsuk & Kalvo, 2026).

## How It Works

1. The network curves are read as links between junctions, as described in [Network Setup](Network_Curves.md).
2. Origins and destinations are moved onto the nearest curve. Points farther than **Max Snap Distance** from the network are left out, with a warning.
3. From each origin, the network distance to every destination is measured.
4. A destination counts when its distance is **at most** the Distance Limit.

A destination at the same location as the origin is not counted (self-access is excluded), so a point does not reach itself when the same points are used as origins and destinations.

!!! warning "Choose origins and destinations that mean something"
    The result depends entirely on what you feed in. Count shops from homes, or schools from homes, rather than every building from every building, so the number answers a clear question.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Origins | O | Points to measure from, for example housing centroids. |
| Destinations | D | Points to reach, for example shop or amenity centroids. |
| Network Curves | C | The street network, split at every junction. |
| Distance Limit | R | Maximum distance along the network. Must be greater than 0. |
| Snap Tolerance | T | Optional. Curve ends closer than this are treated as one junction. -1 (default) uses the Rhino document tolerance. |
| Max Snap Distance | S | Optional. Points farther than this from the network are left out. Default 250. 0 moves every point onto the network, however far. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Reach Count | Rn | Number of destinations reached, one value per origin. An origin left out by Max Snap Distance gives an empty item, so the list stays in step with Origins. |
| Reach Paths | P | The route from the origin to each destination it reaches, one branch per origin. |
