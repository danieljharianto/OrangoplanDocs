# Reach Weight Sum

![Reach Weight Sum](../assets/Analysis/A_Reach_Weight_Sum.png){ width="40" }

Reach Weight Sum works like [Reach Count](Reach_Count.md), but instead of counting destinations it adds up a value for each one. For example: from every home, how many square metres of shops are within a 600 m walk?

It follows the weighted Reach measure of the Urban Network Analysis (UNA) approach of the MIT City Form Lab (Sevtsuk & Mekonnen, 2012; Sevtsuk & Kalvo, 2026).

## How It Works

The steps are the same as in [Reach Count](Reach_Count.md). For each origin, the weights of all destinations within the Distance Limit are added together. Origins are not weighted; only destinations are.

Self-access is excluded: a destination at the same location as the origin is not added.

!!! info "Weights must match destinations"
    Destination Weights needs exactly one value per destination, in the same order. Floor area, number of jobs or number of seats are typical weights.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Origins | O | Points to measure from. |
| Destinations | D | Points to reach. |
| Destination Weights | W | One value per destination, in the same order as Destinations. |
| Network Curves | C | The street network, split at every junction. |
| Distance Limit | R | Maximum distance along the network. Must be greater than 0. |
| Snap Tolerance | T | Optional. Curve ends closer than this are treated as one junction. -1 (default) uses the Rhino document tolerance. |
| Max Snap Distance | S | Optional. Points farther than this from the network are left out. Default 250. 0 moves every point onto the network, however far. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Reach Weight Sum | Rw | Sum of the weights reached, one value per origin. An origin left out by Max Snap Distance gives an empty item. |
