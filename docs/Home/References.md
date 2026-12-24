# References

## Methods Used in OrangoPlan

These works describe the methods the components are built on.

| Component | Method | Reference |
|---|---|---|
| [Reach Count](../Analyse/Reach_Count.md), [Reach Weight Sum](../Analyse/Reach_Weight_Sum.md) | Reach measure on a street network | Sevtsuk & Mekonnen (2012); Sevtsuk & Kalvo (2026) |
| [Shortest Path](../Analyse/Shortest_Path.md), Reach Count, Reach Weight Sum | Shortest path algorithm | Dijkstra (1959) |
| [Convex Hull](../Analyse/Convex_Hull.md) | Monotone chain algorithm | Andrew (1979) |
| [GeoJSON Import](../Table/GeoJSON_Import.md), [GeoJSON Export](../Table/GeoJSON_Export.md) | GeoJSON file format | Butler et al. (2016) |

- Andrew, A. M. (1979). Another efficient algorithm for convex hulls in two dimensions. *Information Processing Letters*, 9(5), 216–219. <https://doi.org/10.1016/0020-0190(79)90072-3>
- Butler, H., Daly, M., Doyle, A., Gillies, S., Hagen, S., & Schaub, T. (2016). *The GeoJSON Format* (RFC 7946). RFC Editor. <https://doi.org/10.17487/RFC7946>
- Dijkstra, E. W. (1959). A note on two problems in connexion with graphs. *Numerische Mathematik*, 1(1), 269–271. <https://doi.org/10.1007/BF01386390>
- Sevtsuk, A., & Kalvo, R. (2026). *urban_network_analysis: the UNA Python package* (Version 2.12.0) [Computer software]. Zenodo. <https://doi.org/10.5281/zenodo.23120398>
- Sevtsuk, A., & Mekonnen, M. (2012). Urban network analysis: A new toolbox for ArcGIS. *Revue internationale de géomatique*, 22(2), 287–305. <https://doi.org/10.3166/rig.22.287-305>

## Further Reading

Background on the topics OrangoPlan deals with. The components do not implement these works directly.

**Accessibility and street networks** (Reach Count, Reach Weight Sum, Service Catchment)

- Geurs, K. T., & van Wee, B. (2004). Accessibility evaluation of land-use and transport strategies: Review and research directions. *Journal of Transport Geography*, 12(2), 127–140. <https://doi.org/10.1016/j.jtrangeo.2003.10.005>
- Haggett, P., & Chorley, R. J. (1969). *Network Analysis in Geography*. London: Edward Arnold.
- Handy, S. L., & Niemeier, D. A. (1997). Measuring accessibility: An exploration of issues and alternatives. *Environment and Planning A*, 29(7), 1175–1194. <https://doi.org/10.1068/a291175>
- Hansen, W. G. (1959). How accessibility shapes land use. *Journal of the American Institute of Planners*, 25(2), 73–76. <https://doi.org/10.1080/01944365908978307>
- Sevtsuk, A. (2010). *Path and Place: A Study of Urban Geometry and Retail Activity in Cambridge and Somerville, MA* [Doctoral dissertation, Massachusetts Institute of Technology]. <https://dspace.mit.edu/handle/1721.1/62034>
- Sevtsuk, A. (2014). Networks of the Built Environment. In D. Offenhuber & C. Ratti (Eds.), *Decoding the City: Urbanism in the Age of Big Data* (pp. 144–159). Birkhäuser. <https://doi.org/10.1515/9783038213925.144>
- Sevtsuk, A., & Kalvo, R. (2024). Modeling pedestrian activity in cities with urban network analysis. *Environment and Planning B: Urban Analytics and City Science*, 52(2), 377–395. <https://doi.org/10.1177/23998083241261766>

**Density: BCR, GFA and FAR** (Calculate Parcel)

- Berghauser Pont, M., & Haupt, P. (2023). *Spacematrix: Space, Density and Urban Form* (Revised ed.). TU Delft OPEN Publishing. <https://doi.org/10.59490/mg.38>

**Plot subdivision** (Recursive Split)

- Vanegas, C. A., Kelly, T., Weber, B., Halatsch, J., Aliaga, D. G., & Müller, P. (2012). Procedural generation of parcels in urban modeling. *Computer Graphics Forum*, 31(2pt3), 681–690. <https://doi.org/10.1111/j.1467-8659.2012.03047.x>

**Street design** (Road Section, Section to Plan)

- National Association of City Transportation Officials. (2013). *Urban Street Design Guide*. Island Press. <https://doi.org/10.5822/978-1-61091-534-2>

## Data in the Tutorial Model

The model in [Tutorial Files](../Help/Tutorial_Files.md) is drawn from New York City open data, downloaded in December 2026 and simplified.

- New York City Department of City Planning. *MapPLUTO* (tax lots, land use, floor area).
- New York City Office of Technology and Innovation. *Building Footprints*. NYC Open Data. <https://data.cityofnewyork.us/d/5zhs-2jue>
- New York City Office of Technology and Innovation. *Centerline* (street centrelines and widths). NYC Open Data. <https://data.cityofnewyork.us/d/inkn-q76z>
