---
title: Analyse
---

# ![](../assets/Section/Analyse.png){ .op-title-icon }Analyse

The Analyse components measure the plan you are drawing. They work directly on Rhino curves and points, so the numbers update while you change the design.

They come in two groups:

- **Geometry**: properties of single shapes, such as their area or an inner point.
- **Network**: distances measured along the street network, such as the shortest route between two points, or how many destinations a building can reach within a walking distance.

| Component | Question it answers |
|---|---|
| ![Centroid](../assets/Analysis/A_Centroid.png){ width="28" } [Centroid](Centroid.md) | Where is a point inside each shape, and how large is it? |
| ![Convex Hull](../assets/Analysis/A_Convex_Hull.png){ width="28" } [Convex Hull](Convex_Hull.md) | What is the smallest convex outline around a set of curves? |
| ![Shortest Path](../assets/Analysis/A_Shortest_Path.png){ width="28" } [Shortest Path](Shortest_Path.md) | What is the shortest route between two points along the network? |
| ![Service Catchment](../assets/Analysis/A_Service_Catchment.png){ width="28" } [Service Catchment](Service_Catchment.md) | How much street lies within a radius of each point? |
| ![Reach Count](../assets/Analysis/A_Reach_Count.png){ width="28" } [Reach Count](Reach_Count.md) | How many destinations can each origin reach within a network distance? |
| ![Reach Weight Sum](../assets/Analysis/A_Reach_Weight_Sum.png){ width="28" } [Reach Weight Sum](Reach_Weight_Sum.md) | How much (floor area, jobs, seats…) can each origin reach within a network distance? |

!!! tip "Read the results as indicative"
    These tools support exploration and comparison between design options. Check results against verified data and local regulations before you base a decision on them.
