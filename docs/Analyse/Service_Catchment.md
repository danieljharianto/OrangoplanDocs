# Service Catchment

![Service Catchment](../assets/Analysis/A_Service_Catchment.png){ width="40" }

Service Catchment measures how much street lies around each point, within a search radius. Use it to compare how well different locations are served by streets.

## How It Works

For each point, the component draws a circle with the search radius around it. Every network curve is cut where it crosses that circle, and the pieces inside the circle are kept. Their total length is the catchment length of that point.

!!! info "Straight-line radius"
    The radius is measured in a straight line from the point, not along the streets. A street inside the circle counts even if it can only be reached by a long detour. For distances measured along the streets, use [Reach Count](Reach_Count.md) or [Reach Weight Sum](Reach_Weight_Sum.md).

## Inputs

| Name | Nick | Description |
|---|---|---|
| Points | P | Points to analyse, for example building centroids. |
| Network Curves | C | The street network. |
| Search Radius | R | Radius of the circle around each point. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Network Lengths | L | Total street length inside the radius, one value per point. |
| Network Boundaries | B | The street pieces inside the radius, one branch per point. |
