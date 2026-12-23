---
hide:
  - toc
  - navigation
---

# Introduction { .op-hidden }

<div class="op-intro" markdown>

![OrangoPlan](assets/001.png){ .op-intro-logo }

OrangoPlan is a parametric urban analysis and design toolkit for Rhino–Grasshopper that enables real-time evaluation of spatial, network, and urban performance within iterative design workflows.

[Install](Getting_Started/Installation.md){ .md-button .md-button--primary } [Tutorial Files](Help/Tutorial_Files.md){ .md-button } [Components](Analyse/index.md){ .md-button }

</div>

<div class="op-video">
  <video autoplay loop muted playsinline>
    <source src="assets/home/hero.mp4" type="video/mp4">
  </video>
</div>

## What a Definition Looks Like

The clips below come from the tutorial model. Each one is a single Grasshopper definition running on the same Rhino file; all of them can be downloaded from [Tutorial Files](Help/Tutorial_Files.md).

<div class="op-feature" markdown>
<div class="op-feature-media"><video autoplay loop muted playsinline><source src="assets/home/road_plan.mp4" type="video/mp4"></video></div>
<div class="op-feature-text" markdown>

#### Roads from a table

The widths of every road type (lanes, curbs, sidewalks, island) are kept in a CSV file. [Section to Plan](Design/Section_to_Plan.md) reads that table and draws the right-of-way, curb and lane lines on the centrelines. Changing a number in the table redraws the plan.

</div>
</div>

<div class="op-feature op-feature--flip" markdown>
<div class="op-feature-media"><video autoplay loop muted playsinline><source src="assets/home/plots.mp4" type="video/mp4"></video></div>
<div class="op-feature-text" markdown>

#### Plots and massing

Road outlines are offset from the centrelines, the site is cut into plots, and each footprint is raised by the floor count stored on it in Rhino. Towers sit on their podium. [Calculate Parcel](Design/Calculate_Parcel.md) then gives BCR, GFA and FAR for every plot.

</div>
</div>

<div class="op-feature" markdown>
<div class="op-feature-media"><video autoplay loop muted playsinline><source src="assets/home/network.mp4" type="video/mp4"></video></div>
<div class="op-feature-text" markdown>

#### Network analysis

On the same model: the street length around each building with [Service Catchment](Analyse/Service_Catchment.md), and the route between two points with [Shortest Path](Analyse/Shortest_Path.md). [Reach Count](Analyse/Reach_Count.md) goes one step further and counts the shops or amenities each home can walk to.

</div>
</div>

## Components

The components sit in four tabs in Grasshopper, and in the same four tabs here.

| Tab | Components |
|---|---|
| [Analyse](Analyse/index.md) | Centroid, Convex Hull, Shortest Path, Service Catchment, Reach Count, Reach Weight Sum |
| [Design](Design/index.md) | Road Offset, Road Chamfer, Road Fillet, Road Section, Section to Plan, Extract Parcel, Recursive Split, Extrude Building, Calculate Parcel, Foreground Bar, Viewport Pie |
| [Utility](Utility/index.md) | Reference by Layer, Reference by Color, Extract Object Attributes, Edit Object Attributes, Bake with Attributes, Match List Text, Match List Geometry |
| [Table](Table/index.md) | CSV Import/Export, XLS Import/Export, GeoJSON Import/Export, Table Preview, Column Add, Column Remove, Pivot by Header, Interval Classifier |

Each component page explains what the component is for, how it works, and its inputs and outputs. If you are new to Grasshopper, learn the basics of lists and data trees first; most questions about OrangoPlan come down to those.

## About

The development of OrangoPlan is driven by a commitment to knowledge sharing and is released as a free plugin to encourage widespread adoption of sustainable, data-informed design practices.

OrangoPlan is developed by Daniel Harianto and is still in active development, so components and this documentation may change between versions.
