---
hide:
  - toc
  - navigation
---

# Introduction { .op-hidden }

<div class="op-intro" markdown>

![Orangoplan](assets/001.png){ .op-intro-logo }

Orangoplan is a parametric urban analysis and design toolkit for Rhino–Grasshopper that enables real-time evaluation of spatial, network, and urban performance within iterative design workflows.

[Install](Getting_Started/Installation.md){ .md-button .md-button--primary } [Tutorial Files](Help/Tutorial_Files.md){ .md-button } [Components](Analyse/index.md){ .md-button }

</div>

<div class="op-video">
  <video autoplay loop muted playsinline width="1600" height="900" poster="assets/home/hero.jpg?v=6">
    <source src="assets/home/hero.mp4?v=6" type="video/mp4">
  </video>
</div>

## What a Definition Looks Like

The clips below come from the tutorial model. Each one is a single Grasshopper definition running on the same Rhino file; all of them can be downloaded from [Tutorial Files](Help/Tutorial_Files.md).

<div class="op-feature" markdown>
<div class="op-feature-media"><video class="op-lazy" width="1820" height="1080" loop muted playsinline preload="none" poster="assets/home/road_plan.jpg"><source src="assets/home/road_plan.mp4?v=4" type="video/mp4"></video></div>
<div class="op-feature-text" markdown>

#### Roads from a table

The widths of every road type (lanes, curbs, sidewalks, island) are kept in a CSV file. [Section to Plan](Design/Section_to_Plan.md) reads that table and draws the right-of-way, curb and lane lines on the centrelines. In the clip, sidewalks and lanes are widened with sliders, and the sections and the plan are redrawn together.

</div>
</div>

<div class="op-feature op-feature--flip" markdown>
<div class="op-feature-media"><video class="op-lazy" width="1820" height="1080" loop muted playsinline preload="none" poster="assets/home/plots.jpg"><source src="assets/home/plots.mp4?v=4" type="video/mp4"></video></div>
<div class="op-feature-text" markdown>

#### Plots and massing

Road outlines are offset from the centrelines, the site is cut into plots, and each footprint is raised by the floor count stored on it in Rhino. In the clip, the floors of towers and landed buildings are changed with a slider each. [Calculate Parcel](Design/Calculate_Parcel.md) then gives BCR, GFA and FAR for every plot.

</div>
</div>

<div class="op-feature" markdown>
<div class="op-feature-media"><video class="op-lazy" width="1820" height="1080" loop muted playsinline preload="none" poster="assets/home/network.jpg"><source src="assets/home/network.mp4?v=4" type="video/mp4"></video></div>
<div class="op-feature-text" markdown>

#### Network analysis

[Reach Count](Analyse/Reach_Count.md) and [Reach Weight Sum](Analyse/Reach_Weight_Sum.md) measure how many shops and amenities, and how much floor area, can be reached on foot along the streets. In the clip, the walking distance changes and every plot is coloured by its result. [Service Catchment](Analyse/Service_Catchment.md) and [Shortest Path](Analyse/Shortest_Path.md) work on the same street lines.

</div>
</div>

## Components

The components sit in four tabs in Grasshopper, and in the same four tabs here.

<div class="op-tabs">
<a class="op-tab" href="Analyse/"><img src="assets/Section/Analyse.png" alt=""><strong>Analyse</strong><span>Centroid, Convex Hull, Shortest Path, Service Catchment, Reach Count, Reach Weight Sum</span></a>
<a class="op-tab" href="Design/"><img src="assets/Section/Design.png" alt=""><strong>Design</strong><span>Road Offset, Road Chamfer, Road Fillet, Road Section, Section to Plan, Extract Parcel, Recursive Split, Extrude Building, Calculate Parcel, Foreground Bar, Viewport Pie</span></a>
<a class="op-tab" href="Utility/"><img src="assets/Section/Utility.png" alt=""><strong>Utility</strong><span>Reference by Layer, Reference by Color, Extract Object Attributes, Edit Object Attributes, Bake with Attributes, Match List Text, Match List Geometry</span></a>
<a class="op-tab" href="Table/"><img src="assets/Section/Table.png" alt=""><strong>Table</strong><span>CSV Import/Export, XLS Import/Export, GeoJSON Import/Export, Table Preview, Column Add, Column Remove, Pivot by Header, Interval Classifier</span></a>
</div>
