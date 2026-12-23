# Network Setup

Shortest Path, Reach Count and Reach Weight Sum all read the street network the same way. This page explains how, because most unexpected results come from the network, not from the components.

## How the Network Is Read

Every input curve becomes **one link** between its start point and its end point, with the curve's length as its distance. Start and end points that lie within **Snap Tolerance** of each other become the same junction.

Two things follow from this:

- **Curves must be split at every junction.** Two streets that cross in the middle, without being split there, are not connected: the route cannot turn from one to the other at the crossing. Split (shatter) the network at its intersections first.
- **Curves must actually touch.** A small gap between two street ends breaks the connection. Close the gap, or raise Snap Tolerance until the ends are treated as one junction.

## Points Off the Network

Origins, destinations and start/end points do not need to lie on the network. Each point is moved to the closest point on the nearest curve, and the route continues from there along that curve. The short straight connection from the point to the street is **not** added to the distance.

In the Reach components, a point farther than **Max Snap Distance** from every curve is left out, with a warning.

!!! tip "Checking a network"
    If routes are missing or Reach returns 0 where you expect more, the network is usually broken into pieces. Preview the network, look for crossings that are not split and ends that do not meet, and fix them before raising tolerances.
