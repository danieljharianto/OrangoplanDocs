# GeoJSON Import

![GeoJSON Import](../assets/Utility/U_Import_GeoJSON.png){ width="40" }

GeoJSON Import reads GIS data (for example plots, buildings or streets exported from QGIS or OpenStreetMap) as Rhino geometry, together with the attributes of every feature.

## How It Works

Each feature becomes one branch, holding its geometry, its attribute names (Keys) and its attribute values (Values).

| GeoJSON geometry | Becomes |
|---|---|
| Point, MultiPoint | Points |
| LineString, MultiLineString | Polylines |
| Polygon, MultiPolygon | Flat surfaces (holes included) |

A multi-geometry gives one branch per part, each with the attributes of its feature. Numbers in the attributes are written with a decimal point (12.5), whatever the Windows language settings.

The two buttons on the component:

- **Import**: when OFF, nothing is read. Turn it ON to import.
- **Remap Center**: when ON, the middle of the data is moved to the model origin (0, 0). Use it for data in real-world coordinates, which are otherwise very far from the origin.

### Coordinates

The coordinate system is given by **EPSG**. If EPSG is left at its default 4326 and the file names another system, the file's system is used. Coordinates become metres as follows:

| EPSG | Coordinates in the file | Conversion |
|---|---|---|
| 4326 (WGS 84) | Longitude and latitude, in degrees | Converted to metres around the middle of the data. Good for areas of a few kilometres. |
| 3857 (Web Mercator) | Mercator metres | Corrected for the Mercator stretch at the latitude of the data, giving true metres. |
| 2263 | US survey feet | Converted to metres. |
| Others | Metres (for example UTM) | Used as they are. |

Every coordinate is finally multiplied by **Scale**.

!!! warning "Use EPSG 4326 or 3857 with Remap Center"
    Converting degrees or Mercator metres is done around the middle of the data. With Remap Center OFF, the conversion is done around (0, 0), which distorts the shapes. Turn Remap Center ON for these systems.

## Inputs

| Name | Nick | Description |
|---|---|---|
| File Path | File | Path to the .geojson file. A relative path is read next to the saved .gh file. |
| Scale | Scale | Multiplier for all coordinates. Default 1. |
| EPSG Code | EPSG | Optional. Coordinate system when the file does not name one. Default 4326. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Geometry | Geo | The geometry, one branch per feature. |
| Keys | K | Attribute names, one branch per feature. |
| Values | V | Attribute values, one branch per feature. |
