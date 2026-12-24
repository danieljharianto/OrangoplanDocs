<p align="center">
  <img src="docs/assets/Logo_readme.png" alt="Orangoplan" width="400">
</p>

# Orangoplan

A free Grasshopper plugin for urban planning and design in Rhino. Current version: **1.2.0**.

Draw streets, plots and buildings in Rhino, and the floor area, BCR and FAR update when you change something. This repository holds the documentation and the tutorial files.

**[Documentation](https://danieljharianto.github.io/OrangoplanDocs/)** · **[Tutorial files](https://danieljharianto.github.io/OrangoplanDocs/Help/Tutorial_Files/)** · **[Food4Rhino](https://www.food4rhino.com/en/app/orangoplan)**

<p align="center">
  <img src="docs/assets/Sample.gif" alt="The eight Orangoplan tutorial files in Rhino and Grasshopper" width="800">
</p>

## Install

- **Rhino 8 (Windows):** run `PackageManager`, search for **orangoplan**, click **Install**, then restart Rhino.
- **Rhino 7 (Windows):** download the Rhino 7 zip from [Food4Rhino](https://www.food4rhino.com/en/app/orangoplan). The steps are on the [Installation page](https://danieljharianto.github.io/OrangoplanDocs/Getting_Started/Installation/).

The components are in the **OPlan** tab in Grasshopper.

## Components

| Tab | Components |
|---|---|
| [Analyse](https://danieljharianto.github.io/OrangoplanDocs/Analyse/) | Centroid, Convex Hull, Shortest Path, Service Catchment, Reach Count, Reach Weight Sum |
| [Design](https://danieljharianto.github.io/OrangoplanDocs/Design/) | Road Offset, Road Chamfer, Road Fillet, Road Section, Section to Plan, Extract Parcel, Recursive Split, Extrude Building, Calculate Parcel, Foreground Bar, Viewport Pie |
| [Utility](https://danieljharianto.github.io/OrangoplanDocs/Utility/) | Reference by Layer, Reference by Color, Extract Object Attributes, Edit Object Attributes, Bake with Attributes, Match List Text, Match List Geometry |
| [Table](https://danieljharianto.github.io/OrangoplanDocs/Table/) | CSV Import/Export, XLS Import/Export, GeoJSON Import/Export, Table Preview, Column Add, Column Remove, Pivot by Header, Interval Classifier |

## What's new in 1.2.0

- **Reach Count** and **Reach Weight Sum**: how many destinations, or how much floor area, can be reached on foot along the streets.
- **Section to Plan**: draws right-of-way, curb, lane and island lines from a road section table.
- CSV and Excel files load as soon as a definition is opened.
- Fixes in GeoJSON Import, Recursive Split, Shortest Path, Bake with Attributes and other components.

## Tutorial files

Eight Grasshopper definitions that share one Rhino 8 model of the blocks around Madison Square Park, New York: [download the zip](https://danieljharianto.github.io/OrangoplanDocs/assets/samples/OrangoPlan_Tutorial_Files.zip). The data sources are listed in [References](https://danieljharianto.github.io/OrangoplanDocs/Home/References/).

## Feedback

Orangoplan is still in development. If something is missing or doesn't work, open an issue in this repository.

Developed by Daniel Harianto.
